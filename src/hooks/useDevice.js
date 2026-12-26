import { useSyncExternalStore } from "react";

// Narrow windows, plus phones held sideways.
const PHONE = "(max-width: 699px), (pointer: coarse) and (max-height: 500px)";
// Anything up to a small laptop, plus touch-first devices as large as an iPad Pro.
const TABLET = "(max-width: 1023px), (pointer: coarse) and (max-width: 1400px)";

const phoneQuery = window.matchMedia(PHONE);
const tabletQuery = window.matchMedia(TABLET);

const subscribe = (callback) => {
  phoneQuery.addEventListener("change", callback);
  tabletQuery.addEventListener("change", callback);
  return () => {
    phoneQuery.removeEventListener("change", callback);
    tabletQuery.removeEventListener("change", callback);
  };
};

const getDevice = () => {
  if (phoneQuery.matches) return "phone";
  if (tabletQuery.matches) return "tablet";
  return "desktop";
};

export const useDevice = () => useSyncExternalStore(subscribe, getDevice);
