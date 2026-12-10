import { motion } from 'motion/react';
import glyphs from '../assets/icons/phosphor.json';
import aliases from '../assets/icons/aliases.json';

export const libraryIconNames = Object.keys(glyphs);
export const iconNames = libraryIconNames.flatMap(name => [name, name + '-filled']);

export function Icon({ name, variant, size = 24, className, title }) {
  const baseName = name?.replace(/-filled$/, '');
  const glyphName = Object.hasOwn(glyphs, baseName) ? baseName : aliases[name] ?? aliases[baseName];
  const weight = variant ?? (name?.endsWith('-filled') ? 'fill' : 'outline');
  const paths = Object.hasOwn(glyphs, glyphName) ? glyphs[glyphName][weight] : undefined;
  if (!paths) return null;

  return <svg className={['wk-icon', className].filter(Boolean).join(' ')}
    width={size} height={size} viewBox="0 0 256 256" fill="currentColor"
    role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}
    data-icon={glyphName} data-icon-variant={weight}>
    {paths.map((path, index) => <path key={index} d={path} />)}
  </svg>;
}

export function WorkoutIcon({ kind, ...props }) {
  return <Icon {...props} name={kind === 'balance' ? 'flower-lotus' : 'person-arms-spread'} />;
}

export function AnimatedCheck({ size, transition }) {
  return <svg className="wk-icon" width={size} height={size} viewBox="0 0 256 256" fill="none" aria-hidden="true">
    <motion.path d="m40 144 56 56L224 72" stroke="currentColor" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"
      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={transition} />
  </svg>;
}
