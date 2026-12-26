import { WindowControls } from "@components/WindowControls";

export const WindowHeader = ({ target, title, children }) => (
  <header className="window-header">
    <WindowControls target={target} />
    <h2>{title}</h2>
    <div className="actions">{children}</div>
  </header>
);
