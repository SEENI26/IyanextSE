import React, { Suspense, lazy, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { prefersReducedMotion } from '../../lib/env.js';
import HeroScene from './scenes/HeroScene.jsx';
import InfinityScene from './scenes/InfinityScene.jsx';
import CityScene from './scenes/CityScene.jsx';
import UniverseScene from './scenes/UniverseScene.jsx';
import StepsScene from './scenes/StepsScene.jsx';
import PortalScene from './scenes/PortalScene.jsx';
import ContactScene from './scenes/ContactScene.jsx';
// These two bring code no other scene needs (the model and Draco loaders, GSAP), so each loads only
// on the page that shows it; every other 3D scene keeps the small shared chunk.
function onDemand(load) {
  const Scene = lazy(load);
  return function OnDemandScene(props) {
    return (
      <Suspense fallback={null}>
        <Scene {...props} />
      </Suspense>
    );
  };
}
const RestaurantScene = onDemand(() => import('./scenes/RestaurantScene.jsx'));
const ProductScene = onDemand(() => import('./scenes/ProductScene.jsx'));

const SCENES = {
  hero: { Component: HeroScene, camera: { position: [0, 0, 8], fov: 36 } },
  infinity: { Component: InfinityScene, camera: { position: [0, 0, 7], fov: 36 } },
  city: { Component: CityScene, orthographic: true, camera: { position: [14, 12, 14], zoom: 36, near: 0.1, far: 100 } },
  universe: { Component: UniverseScene, camera: { position: [0, 4.4, 9.2], fov: 36 } },
  steps: { Component: StepsScene, orthographic: true, camera: { position: [12, 10, 12], zoom: 50, near: 0.1, far: 100 } },
  portal: { Component: PortalScene, camera: { position: [0, 0, 6], fov: 50 } },
  contact: { Component: ContactScene, camera: { position: [0, 1.3, 7.4], fov: 36 } },
  product: { Component: ProductScene, camera: { position: [0, 2.3, 9.4], fov: 30 } },
  restaurant: { Component: RestaurantScene, shadows: true, camera: { position: [10.5, 8.5, 12.5], fov: 30, near: 0.5, far: 120 } },
};

// Reflections for the metallic materials, generated in code so no HDR file is downloaded.
function Environment() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    return () => {
      scene.environment = null;
      target.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

export default function SceneCanvas({ scene, active, sceneProps }) {
  const def = SCENES[scene];
  const still = prefersReducedMotion();
  if (!def) return null;
  const { Component } = def;
  return (
    <Canvas
      orthographic={!!def.orthographic}
      shadows={def.shadows || false}
      flat={!!def.flat}
      camera={def.camera}
      dpr={[1, 1.75]}
      frameloop={active ? (still ? 'demand' : 'always') : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0, touchAction: 'pan-y' }}
      aria-hidden="true"
    >
      <Environment />
      <Component {...sceneProps} still={still} />
    </Canvas>
  );
}
