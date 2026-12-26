import clsx from "clsx";
import { APPS } from "./data";

// The macOS icon PNGs have transparent padding; scale it away so they line up
// with the drawn tiles.
const Glyph = ({ app }) => {
  if (app.icon) {
    return (
      <img src={app.icon} alt="" draggable="false" className="size-full scale-[1.22] object-contain" />
    );
  }

  if (app.art) {
    return (
      <img src={app.art} alt="" draggable="false" className="size-full rounded-[23%]" />
    );
  }

  return (
    <span
      className="flex size-full items-center justify-center rounded-[23%] bg-white"
      style={{ background: app.bg }}
    >
      <img src={app.tile} alt="" draggable="false" className="size-[58%] object-contain" />
    </span>
  );
};

export const IconLabel = ({ children }) => (
  <span className="ios-label w-full truncate text-center text-[11px] font-medium text-white md:text-[13px]">
    {children}
  </span>
);

const WRAPPER =
  "flex min-w-0 flex-col items-center gap-1.5 transition active:brightness-75";
const SIZE = "size-15 md:size-18 short:size-13";

export const AppIcon = ({ id, onOpen, hideLabel }) => {
  const app = APPS[id];

  return (
    <button
      type="button"
      aria-label={app.name}
      className={WRAPPER}
      onClick={(e) =>
        onOpen(id, e.currentTarget.firstElementChild.getBoundingClientRect())
      }
    >
      <span className={clsx("block", SIZE)}>
        <Glyph app={app} />
      </span>
      {!hideLabel && <IconLabel>{app.name}</IconLabel>}
    </button>
  );
};

export const LinkIcon = ({ link }) => (
  <a
    href={link.link}
    target="_blank"
    rel="noopener noreferrer"
    className={WRAPPER}
  >
    <span className={clsx("block", SIZE)}>
      <Glyph app={{ art: link.art, tile: link.icon, bg: link.bg }} />
    </span>
    <IconLabel>{link.text}</IconLabel>
  </a>
);

export const FolderIcon = ({ folder, onOpen }) => (
  <button type="button" className={WRAPPER} onClick={() => onOpen(folder)}>
    <span
      className={clsx(
        "grid grid-cols-2 content-start gap-1 rounded-[23%] bg-white/25 p-2 backdrop-blur-xl md:p-2.5",
        SIZE
      )}
    >
      {folder.children.slice(0, 4).map((file) => (
        <img
          key={file.id}
          src={file.icon}
          alt=""
          draggable="false"
          className="aspect-square w-full object-contain"
        />
      ))}
    </span>
    <IconLabel>{folder.name}</IconLabel>
  </button>
);
