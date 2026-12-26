import React, { useEffect, useRef, useState } from 'react';
import { useInView } from '../../lib/motion.js';
import { hasWebGL, wantsLightMode } from '../../lib/env.js';

// The 3D gate scene for the plate-check card (the page is built from iyanext-anpr-project and lives in
// /public/anpr). The poster is the first thing anyone sees. The scene is loaded only once the card is
// near the screen, and not at all for people who asked for less motion or less data, on slow
// connections, on low-end phones or without WebGL: they keep the poster, as with the hero.
export default function AnprScene() {
  const box = useRef(null);
  const frame = useRef(null);
  const near = useInView(box, { once: true, margin: '200px 0px' });
  const [auto, setAuto] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAuto(hasWebGL() && !wantsLightMode());
  }, []);

  const mounted = auto && near;

  // The scene tells this page when its first frame is up; until then the poster stays in view.
  useEffect(() => {
    if (!mounted) return undefined;
    const onMessage = (e) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      if (e.data && e.data.anpr === 'ready') setReady(true);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [mounted]);

  return (
    <div className="ai-shot ai-scene" ref={box}>
      <img className="ai-scene-poster" src="/anpr/poster.jpg" width="1280" height="720" alt="Blue car with number plate TN 45 AB 1234 being read at an apartment gate" decoding="async" loading="lazy" />
      {mounted && (
        <iframe
          ref={frame}
          className={'ai-scene-frame' + (ready ? ' is-on' : '')}
          src="/anpr/scene.html#embed"
          title="3D view of a car being recognised by its number plate at an apartment gate"
          tabIndex={-1}
          scrolling="no"
        />
      )}
    </div>
  );
}
