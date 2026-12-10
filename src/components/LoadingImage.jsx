import { useState } from 'react';
import { motion } from 'motion/react';

export function Shimmer({ className, style }) {
  return <span className={['wk-shimmer', className].filter(Boolean).join(' ')} style={style} aria-hidden="true" />;
}

export function LoadingImage(props) {
  return <ImageSlot key={props.src} {...props} />;
}

function ImageSlot({ className, src, alt = '', loading, fetchPriority, style }) {
  const [state, setState] = useState(src ? 'loading' : 'error');
  const Slot = style ? motion.span : 'span';
  return <Slot className={['wk-image-slot', className].filter(Boolean).join(' ')} style={style} data-state={state}>
    {state === 'loading' && <Shimmer className="wk-image-slot__placeholder" />}
    {state !== 'error' && <img src={src} alt={alt} loading={loading} fetchPriority={fetchPriority} decoding="async" draggable={false}
      onLoad={() => setState('ready')} onError={() => setState('error')} />}
    {state === 'error' && alt && <span className="wk-image-slot__error">Иллюстрация не загрузилась</span>}
  </Slot>;
}
