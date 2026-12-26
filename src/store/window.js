import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "@constants";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

export const useWindowStore = create(
  immer((set) => {
    const update = (windowKey, change) =>
      set((state) => {
        const win = state.windows[windowKey];
        if (win) change(win, state);
      });

    const bringToFront = (windowKey, win, state) => {
      if (state.frontWindow === windowKey) return;
      state.frontWindow = windowKey;
      win.zIndex = state.nextZIndex++;
    };

    return {
      windows: WINDOW_CONFIG,
      nextZIndex: INITIAL_Z_INDEX + 1,
      frontWindow: null,

      openWindow: (windowKey, data = null) =>
        update(windowKey, (win, state) => {
          win.isOpen = true;
          win.isMinimized = false;
          win.data = data;
          bringToFront(windowKey, win, state);
        }),

      // `data` is kept so the content stays visible while the window fades out.
      closeWindow: (windowKey) =>
        update(windowKey, (win) => {
          win.isOpen = false;
          win.isMinimized = false;
          win.isMaximized = false;
        }),

      minimizeWindow: (windowKey) =>
        update(windowKey, (win) => {
          win.isMinimized = true;
        }),

      toggleMaximize: (windowKey) =>
        update(windowKey, (win) => {
          win.isMaximized = !win.isMaximized;
        }),

      // Raises an open window, restoring it from the dock if needed.
      focusWindow: (windowKey) =>
        update(windowKey, (win, state) => {
          win.isMinimized = false;
          bringToFront(windowKey, win, state);
        }),
    };
  })
);
