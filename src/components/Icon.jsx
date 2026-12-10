import collectionsIcon from '../assets/icons/collections.svg';
import restrictionsIcon from '../assets/icons/restrictions.svg';
import profileAsset0 from "../assets/profile/profile.svg";
import profileAsset1 from "../assets/profile/bell.svg";
import profileAsset2 from "../assets/profile/back.svg";
import profileAsset3 from "../assets/profile/info.svg";
import profileAsset4 from "../assets/profile/list.svg";
import profileAsset5 from "../assets/profile/chevron.svg";
import profileAsset6 from "../assets/profile/settings.svg";
import profileAsset7 from "../assets/profile/calendar.svg";
import profileAsset8 from "../assets/profile/empty.svg";
import profileAsset9 from "../assets/profile/info-small.svg";
import profileAsset10 from "../assets/profile/check-small.svg";

const images = {
  grid: collectionsIcon,
  restrictions: restrictionsIcon,
  'profile': profileAsset0,
  'profile-bell': profileAsset1,
  'profile-back': profileAsset2,
  'profile-info': profileAsset3,
  'profile-list': profileAsset4,
  'profile-chevron': profileAsset5,
  'reminder-settings': profileAsset6,
  'reminder-calendar': profileAsset7,
  'reminder-empty': profileAsset8,
  'limits-info': profileAsset9,
  'limits-check': profileAsset10,
};

const paths = {
  sort: <path d="M7 20V4m0 0L4 7m3-3 3 3m7-3v16m0 0-3-3m3 3 3-3" />,
  chart: <path d="M5 18V8m5 10V4m5 14v-7m5 7V6" />,
  medal: <><path d="M7 3h10l4 5-6 7H9L3 8zM7 3l5 10 5-10M5 7h14" /><circle cx="12" cy="17" r="4" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="3.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  'chevron-right': <path d="m9.5 6 6 6-6 6" />,
  'chevron-left': <path d="m14.5 6-6 6 6 6" />,
  'chevron-down': <path d="m6 9.5 6 6 6-6" />,
  close: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  check: <path d="m5.5 12.5 4.2 4.2L18.5 8" />,
  play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />,
  pause: <><rect x="7" y="5.5" width="3.5" height="13" rx="1.2" fill="currentColor" stroke="none" /><rect x="13.5" y="5.5" width="3.5" height="13" rx="1.2" fill="currentColor" stroke="none" /></>,
  next: <><path d="M6 5.5v13l9-6.5z" fill="currentColor" /><path d="M18 5.5v13" /></>,
  prev: <><path d="M18 5.5v13l-9-6.5z" fill="currentColor" /><path d="M6 5.5v13" /></>,
  bell: <><path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></>,
  sparkles: <><path d="M12 3.5 13.6 8.4 18.5 10l-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6z" /><path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" /></>,
  'arrow-right': <path d="M5 12h14m-5.5-5.5L19 12l-5.5 5.5" />,
  share: <><path d="M12 15V4m-4.5 4.5L12 4l4.5 4.5" /><path d="M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13" /></>,
  refresh: <><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" /><path d="M19.5 4.5v4h-4" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  bulb: <><path d="M9 17.5h6M10 20.5h4" /><path d="M12 3.5a5.5 5.5 0 0 0-3.2 10c.7.5 1.2 1.3 1.2 2.1v.4h4v-.4c0-.8.5-1.6 1.2-2.1A5.5 5.5 0 0 0 12 3.5z" /></>,
  heart: <path d="M12 19.5s-7-4.3-7-9.6A4 4 0 0 1 12 7.6a4 4 0 0 1 7 2.3c0 5.3-7 9.6-7 9.6z" />,
  trash: <><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7" /><path d="M10 11v5M14 11v5" /></>,
  'arrow-left': <path d="M19 12H5m5.5-5.5L5 12l5.5 5.5" />,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5.5M12 7.6v.2" /></>,
  user: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 19.5c1.3-3.3 4-5 7-5s5.7 1.7 7 5" /></>,
  list: <path d="M5 7h14M5 12h14M5 17h14" />,
  body: <><circle cx="12" cy="5" r="2" /><path d="M12 7.5v6.5m0 0-3 6m3-6 3 6M6.5 10 12 9l5.5 1" /></>,
  balance: <><circle cx="10" cy="4.8" r="2" /><path d="M10 7.3 11 13l-3.5 7M11 13l5 2.5M7 10.5l4-1.5 5.5-2" /></>,
  bolt: <path d="M13 3 6 13.5h5L10 21l7-10.5h-5z" />,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  wifi: <><path d="M3.5 9a12 12 0 0 1 17 0M6.5 12.2a7.5 7.5 0 0 1 11 0M9.5 15.3a3.2 3.2 0 0 1 5 0" /><circle cx="12" cy="18.5" r="1" fill="currentColor" /></>,
};

const library = Object.fromEntries(Object.entries(import.meta.glob('../assets/icons/library/*.svg', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
})).map(([file, url]) => [file.split('/').at(-1).slice(0, -4), url]));
library.more = library['more-horizontal'];

export const libraryIconNames = Object.keys(library).filter(name => name !== 'more');
export const iconNames = [...new Set([...Object.keys(paths), ...Object.keys(images), ...libraryIconNames])];

export function Icon({ name, size = 24, stroke = 1.8, className, title, colorize = false, ...rest }) {
  const asset = library[name] && (colorize || !(images[name] || paths[name])) ? library[name] : colorize ? images[name] : null;
  if (asset) return <span className={['wk-icon', 'wk-icon--mask', className].filter(Boolean).join(' ')}
    style={{ width: size, height: size, maskImage: 'url("' + asset + '")' }}
    role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} {...rest} />;
  if (images[name]) return <img className={className} src={images[name]} alt={title ?? ''} {...rest} />;
  return <svg className={'wk-icon' + (className ? ' ' + className : '')} width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
    role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} {...rest}>
    {paths[name]}
  </svg>;
}
