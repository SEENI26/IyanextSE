"use client";

import dynamic from "next/dynamic";
import { useCallback, useState, useSyncExternalStore } from "react";

// three.js reads browser APIs, so the scene never renders on the server.
const EagleScene = dynamic(() => import("./EagleScene"), { ssr: false });

const QUERIES = ["(prefers-reduced-motion: reduce)", "(pointer: coarse)", "(max-width: 767px)"];

let webgl: boolean | undefined;
function hasWebGL() {
  if (webgl === undefined) {
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
  }
  return webgl;
}

/** 3D only on a capable, desktop-class device that has not asked for less motion or data. */
function canRun3D() {
  const [reduced, coarse, narrow] = QUERIES.map((q) => matchMedia(q).matches);
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return !reduced && !(coarse && narrow) && !saveData && hasWebGL();
}

function subscribe(onChange: () => void) {
  const lists = QUERIES.map((q) => matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}

/**
 * Hero eagle. Server HTML shows the static mark with a soft glow; capable
 * browsers then load the WebGL particle eagle and cross-fade to it.
 */
export function EagleStage() {
  const enabled = useSyncExternalStore(subscribe, canRun3D, () => false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  return (
    <div className="eagle-stage" data-ready={enabled && ready}>
      <div className="eagle-static">
        {/* eslint-disable-next-line @next/next/no-img-element -- local SVG mark, decorative */}
        <img src="/icon.svg" alt="" width={480} height={480} />
      </div>
      {enabled && <EagleScene onReady={onReady} />}
    </div>
  );
}
