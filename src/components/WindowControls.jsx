import { Maximize2, Minus, X } from "lucide-react";
import { useWindowStore } from "@store/window";

export const WindowControls = ({ target }) => {
  const { closeWindow, minimizeWindow, toggleMaximize } = useWindowStore();

  return (
    <div className="window-controls">
      <button
        type="button"
        aria-label="Close"
        className="close"
        onClick={() => closeWindow(target)}
      >
        <X />
      </button>
      <button
        type="button"
        aria-label="Minimize"
        className="minimize"
        onClick={() => minimizeWindow(target)}
      >
        <Minus />
      </button>
      <button
        type="button"
        aria-label="Zoom"
        className="maximize"
        onClick={() => toggleMaximize(target)}
      >
        <Maximize2 />
      </button>
    </div>
  );
};
