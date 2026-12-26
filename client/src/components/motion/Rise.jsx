import React, { useRef } from 'react';
import { revealOnScroll, useBrowserLayoutEffect } from '../../lib/motion.js';

// An element that rises into place the first time it scrolls into view. `still` turns that off.
export default function Rise({ as: Tag = 'div', still, y = 0, scale, duration, delay = 0, children, ...rest }) {
  const ref = useRef(null);
  useBrowserLayoutEffect(() => {
    if (still) return undefined;
    return revealOnScroll(ref.current, { y, scale, duration, delay });
  }, [still]);
  return <Tag ref={ref} {...rest}>{children}</Tag>;
}
