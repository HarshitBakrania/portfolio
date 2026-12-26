import clsx from "clsx";
import { HistoryButtons } from "@components/HistoryButtons";
import { WindowControls } from "@components/WindowControls";
import { locations } from "@constants";
import { WindowWrapper } from "@hoc/WindowWrapper";
import { useHistory } from "@hooks/useHistory";
import { useWindowStore } from "@store/window";

const SECTIONS = [
  { title: "Favourites", items: Object.values(locations) },
  { title: "Projects", items: locations.projects.children },
  { title: "Client Work", items: locations.clientwork.children },
];

const Finder = ({ windowData }) => {
  const openWindow = useWindowStore((state) => state.openWindow);
  const history = useHistory(windowData?.location ?? locations.about, windowData);
  const folder = history.current;

  const openItem = (item) => {
    if (item.kind === "folder") history.visit(item);
    else if (item.fileType === "pdf") openWindow("resume");
    else if (item.fileType === "txt") openWindow("txtfile", item);
    else if (item.fileType === "img") openWindow("imgfile", item);
    else if (item.fileType === "url") {
      window.open(item.href, "_blank", "noopener");
    }
  };

  return (
    <>
      <header className="window-header">
        <WindowControls target="finder" />
        <HistoryButtons history={history} />
        <h2 className="!text-left">{folder.name}</h2>
      </header>

      <div className="flex min-h-0 flex-1 bg-white">
        <div className="sidebar">
          {SECTIONS.map(({ title, items }) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item.name}>
                    <button
                      type="button"
                      className={clsx(item === folder && "active")}
                      onClick={() => history.visit(item)}
                    >
                      <img src={item.icon} className="w-4" alt="" />
                      <span className="truncate">{item.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ul className="files">
          {folder.children.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => openItem(item)}>
                <img src={item.icon} alt="" />
                <span>{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export const FinderWindow = WindowWrapper(Finder, "finder", { x: 0.3, y: 0.3 });
