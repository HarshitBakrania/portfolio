import { useState } from "react";

// Back/forward within one window. A new `source` object restarts at `initial`.
export const useHistory = (initial, source) => {
  const [state, setState] = useState({ entries: [initial], index: 0, source });

  let current = state;
  if (state.source !== source) {
    current = { entries: [initial], index: 0, source };
    setState(current);
  }

  const { entries, index } = current;
  const move = (step) => setState({ ...current, index: index + step });

  return {
    current: entries[index],
    canGoBack: index > 0,
    canGoForward: index < entries.length - 1,
    back: () => move(-1),
    forward: () => move(1),
    visit: (entry) => {
      if (entry === entries[index]) return;
      const kept = entries.slice(0, index + 1);
      setState({ ...current, entries: [...kept, entry], index: index + 1 });
    },
  };
};
