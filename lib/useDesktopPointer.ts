"use client";

import { useSyncExternalStore } from "react";

// True only on a laptop/desktop-sized screen with a real mouse or trackpad.
// Pointer-following effects (cursor ring, tilting cards, magnetic buttons) use this so they never run
// on phones and tablets, where they get stuck after a tap or misplace things while scrolling.
// It updates live if the window is resized or the browser's device mode changes.
const QUERY = "(hover: hover) and (pointer: fine) and (min-width: 1024px)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function useDesktopPointer() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false, // server: assume touch, so nothing pointer-driven is rendered before hydration
  );
}
