import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { hasWebGL, wantsLightMode } from '../../lib/env.js';

// Three.js and every scene live in one lazily loaded chunk, fetched the first
// time a stage scrolls near the viewport.
const SceneCanvas = lazy(() => import('./SceneCanvas.jsx'));

/**
 * A slot for a 3D centrepiece.
 * With WebGL: renders the named Three.js scene, paused while off screen.
 * Without WebGL, or for reduced-motion, data-saver, slow-connection and low-end phone visitors:
 * renders its children (the prerendered CSS version) and never downloads Three.js.
 */
export default function Stage3D({ scene, sceneProps, overlay, children, onMouseMove, onMouseLeave, ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const [inView, setInView] = useState(false);
  const webgl = hasWebGL() && !wantsLightMode();

  useEffect(() => {
    if (!webgl || !ref.current) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [webgl]);

  if (!webgl) {
    return (
      <div ref={ref} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} data-stage={scene} {...rest}>
      {seen ? (
        <Suspense fallback={null}>
          <SceneCanvas scene={scene} active={inView} sceneProps={sceneProps} />
        </Suspense>
      ) : null}
      {overlay}
    </div>
  );
}
