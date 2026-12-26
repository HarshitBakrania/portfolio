import { create } from "zustand";

// Every step (opening an app, pushing a screen) is a browser history entry, so
// the phone's own back button/gesture moves through the UI instead of leaving.
const HOME = { app: null, root: null, path: [], origin: null, folder: null };
let entries = [HOME];

const currentIndex = () => window.history.state?.mobileIndex ?? 0;

const ROOTS = {
  finder: { type: "files" },
  safari: { type: "projects" },
  terminal: { type: "skills" },
  contact: { type: "contact" },
  photos: { type: "photos" },
  notes: { type: "about" },
  resume: { type: "resume" },
};

export const useMobileStore = create((set, get) => {
  const navigate = (next) => {
    const index = currentIndex() + 1;
    entries = [...entries.slice(0, index), next];
    window.history.pushState({ mobileIndex: index }, "");
    set({ nav: next });
  };

  // A second tap before the first lands would step back past our own entries
  // and leave the site, so only one step may be in flight.
  let isGoingBack = false;
  const goBack = (steps) => {
    if (isGoingBack || currentIndex() === 0) return;
    isGoingBack = true;
    window.history.go(-steps);
  };

  return {
    nav: HOME,

    openFolder: (folder) => navigate({ ...HOME, folder }),

    // `origin` is the tapped icon's rect, which the app zooms out of.
    // `root` replaces the app's usual first screen.
    openApp: (app, { origin = null, root = null } = {}) =>
      navigate({ ...HOME, app, origin, root: root ?? ROOTS[app] }),

    push: (screen) => {
      const { nav } = get();
      navigate({ ...nav, path: [...nav.path, screen] });
    },

    setRoot: (root) => navigate({ ...get().nav, root, path: [] }),

    back: () => goBack(1),

    goHome: () => goBack(currentIndex()),

    listen: () => {
      const sync = () => {
        isGoingBack = false;
        set({ nav: entries[currentIndex()] ?? HOME });
      };
      // After a reload the entries are gone, so start again from home.
      if (!entries[currentIndex()]) {
        window.history.replaceState({ mobileIndex: 0 }, "");
      }
      sync();
      window.addEventListener("popstate", sync);
      return () => window.removeEventListener("popstate", sync);
    },
  };
});
