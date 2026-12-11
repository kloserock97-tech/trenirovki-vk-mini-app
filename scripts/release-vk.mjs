import { createHash } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { stripVTControlCharacters } from 'node:util';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const releaseRef = 'refs/heads/release/vk';
const appId = 54932850;
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
const readJson = filename => JSON.parse(readFileSync(filename, 'utf8'));
const sha256 = filename => createHash('sha256').update(readFileSync(filename)).digest('hex');

const versionPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const appVersion = readJson(path.join(root, 'package.json')).version;
const compareVersions = (first, second) => {
  const [a, b, c] = first.split('.').map(Number);
  const [x, y, z] = second.split('.').map(Number);
  return a - x || b - y || c - z;
};

function currentRelease() {
  if (!versionPattern.test(appVersion)) throw new Error('Укажите версию приложения в формате major.minor.patch в package.json.');
  const lock = readJson(path.join(root, 'package-lock.json'));
  if (lock.version !== appVersion || lock.packages[''].version !== appVersion) {
    throw new Error('Версии в package.json и package-lock.json должны совпадать.');
  }
  if (git('status', '--porcelain')) throw new Error('Для релиза нужен чистый рабочий каталог.');
  const commit = git('rev-parse', 'HEAD');
  const [remoteCommit] = git('ls-remote', '--exit-code', 'origin', releaseRef).split(/\s+/);
  if (commit !== remoteCommit) throw new Error('Возьмите последний коммит origin/release/vk перед публикацией.');
  const published = git('ls-remote', '--tags', 'origin', 'refs/tags/vk-*', 'refs/tags/app-v*');
  const tags = [...published.matchAll(/^([a-f\d]+)\s+refs\/tags\/vk-(dev|prod)-(\d+)\^\{\}$/gm)];
  let publishedProd = false;
  for (const environment of ['dev', 'prod']) {
    const latest = tags.filter(tag => tag[2] === environment).sort((a, b) => Number(b[3]) - Number(a[3]))[0];
    if (!latest) continue;
    if (environment === 'prod') publishedProd = latest[1] === commit;
    try { git('merge-base', '--is-ancestor', latest[1], commit); }
    catch { throw new Error('Кандидат должен содержать исходник последней выкладки ' + environment + '.'); }
  }
  const versionTags = [...published.matchAll(/^([a-f\d]+)\s+refs\/tags\/app-v([\d.]+)\^\{\}$/gm)]
    .filter(tag => versionPattern.test(tag[2]));
  const latestVersion = versionTags.sort((a, b) => compareVersions(b[2], a[2]))[0];
  const versionTag = versionTags.find(tag => tag[2] === appVersion);
  if (latestVersion && (compareVersions(appVersion, latestVersion[2]) < 0 || (versionTag && versionTag[1] !== commit))) {
    throw new Error('Версия ' + appVersion + ' уже занята. Укажите номер выше ' + latestVersion[2] + ' для новой сборки.');
  }
  return { commit, versionReserved: Boolean(versionTag), publishedProd };
}

async function verifyHosting(endpoint, commit) {
  const manifest = new URL('release.json', endpoint);
  for (let attempt = 0; attempt < 8; attempt++) {
    const response = await fetch(manifest, { cache: 'no-store', signal: AbortSignal.timeout(8000) }).catch(() => null);
    if (response?.ok) {
      const live = await response.json().catch(() => null);
      if (live?.commit === commit && live.appVersion === appVersion) return;
    }
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
  throw new Error('VK Hosting пока не отдаёт манифест ожидаемой сборки.');
}

function upload(directory, environment) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [
      path.join(root, 'node_modules/@vkontakte/vk-miniapps-deploy/bin/vk-miniapps-deploy'),
    ], {
      cwd: directory,
      env: { ...process.env, MINI_APPS_APP_ID: String(appId), MINI_APPS_ENVIRONMENT: environment, CI_URLS: 'true', NO_COLOR: '1' },
      stdio: ['inherit', 'pipe', 'pipe'],
    });
    let version;
    let endpoint;
    const key = environment === 'dev' ? 'vk_app_desktop_dev_url' : 'iframe_secure_url';
    for (const stream of [child.stdout, child.stderr]) {
      createInterface({ input: stream, terminal: false }).on('line', raw => {
        const line = stripVTControlCharacters(raw).trim();
        if (line.includes('Please, enter code from Administration')) return;
        if (line) console.log(line.replace(/(\b(?:mini_apps_access_token|access_token|auth_token|code|key)=)[^\s&"'<>]+/gi, '$1[скрыто]'));
        if (line.startsWith('Please, confirm deploy on your phone.')) {
          console.log('Если VK прислал код выкладки в «Администрирование», введите его в этой консоли.');
        }
        const uploaded = line.match(/^Uploaded version (\d+)!$/);
        if (uploaded) version = uploaded[1];
        if (line.startsWith(key + ':')) endpoint = line.slice(key.length + 1).trim();
      });
    }
    child.once('error', reject);
    child.once('close', code => {
      if (code === 0 && version && endpoint) resolve({ version, endpoint });
      else reject(new Error('VK CLI не подтвердил смену адреса нужного окружения.'));
    });
  });
}

async function release(environment) {
  const { commit, versionReserved, publishedProd } = currentRelease();
  if (environment === 'check') {
    console.log('Версия приложения', appVersion, '· актуальный коммит VK', commit);
    return;
  }
  const directory = path.join(root, '.vk-release', commit);
  const dist = path.join(directory, 'dist');
  const bundle = path.join(directory, 'build.zip');
  const devReceipt = path.join(directory, 'dev.json');
  const prodReceipt = path.join(directory, 'prod.json');
  const config = readJson(path.join(root, 'vk-hosting-config.json'));
  if (config.app_id !== appId) throw new Error('Неверный ID приложения VK.');

  mkdirSync(directory, { recursive: true, mode: 0o700 });
  if (environment === 'dev') {
    if (versionReserved || existsSync(devReceipt)) throw new Error('Версия ' + appVersion + ' уже опубликована в dev. Используйте её архив для prod.');
    execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--outDir', dist, '--emptyOutDir'], { cwd: root, stdio: 'inherit' });
    writeFileSync(path.join(dist, 'release.json'), JSON.stringify({ commit, appVersion }) + '\n');
  } else {
    if (publishedProd || existsSync(prodReceipt)) throw new Error('Из этого коммита уже выпущен prod. Проверьте запись о выкладке.');
    if (!versionReserved || !existsSync(devReceipt) || !existsSync(bundle)) throw new Error('Сначала опубликуйте этот коммит в dev.');
    const dev = readJson(devReceipt);
    if (dev.commit !== commit || dev.appVersion !== appVersion || dev.archiveSha256 !== sha256(bundle)) throw new Error('Архив отличается от подтверждённой dev-сборки.');
    await verifyHosting(dev.endpoint, commit);
    config.bundleFile = './build.zip';
  }

  writeFileSync(path.join(directory, 'vk-hosting-config.json'), JSON.stringify({
    ...config, static_path: 'dist', update_dev: environment === 'dev', update_prod: environment === 'production', noprompt: true,
  }, null, 2) + '\n');
  const latest = currentRelease();
  if (environment === 'dev' && latest.versionReserved) throw new Error('Версия приложения уже занята другой выкладкой.');
  if (environment === 'production' && latest.publishedProd) throw new Error('Этот коммит уже опубликован в prod.');
  const result = await upload(directory, environment);
  const receipt = { ...result, appVersion, commit, environment, archiveSha256: sha256(bundle), publishedAt: new Date().toISOString() };
  const receiptPath = environment === 'dev' ? devReceipt : prodReceipt;
  writeFileSync(receiptPath, JSON.stringify(receipt, null, 2) + '\n');
  await verifyHosting(result.endpoint, commit);
  const tag = 'vk-' + (environment === 'dev' ? 'dev' : 'prod') + '-' + result.version;
  const tags = environment === 'dev' ? [tag, 'app-v' + appVersion] : [tag];
  for (const name of tags) {
    git('-c', 'user.name=VK Release', '-c', 'user.email=release@users.noreply.github.com',
      'tag', '-a', name, commit, '-m', JSON.stringify(receipt, null, 2));
  }
  git('push', '--atomic', 'origin', ...tags.map(name => 'refs/tags/' + name));
  console.log('Подтверждённый релиз', appVersion, tag, result.endpoint);
}

const mode = process.argv[2];
if (!['check', 'dev', 'production'].includes(mode)) throw new Error('Используйте check, dev или production.');
await release(mode);
