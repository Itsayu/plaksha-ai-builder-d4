"use client";

import { useSyncExternalStore } from "react";

// A tiny shared flag: false while the intro loader is covering the page, true once it has lifted.
// Components that animate on load (like the hero) wait for it so the animation isn't hidden.

let ready = false;
const listeners = new Set<() => void>();

export function markSiteReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useSiteReady() {
  return useSyncExternalStore(
    subscribe,
    () => ready,
    () => false, // on the server the loader is always showing
  );
}
