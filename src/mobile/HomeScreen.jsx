import dayjs from "dayjs";
import { useMobileStore } from "@store/mobile";
import { AppIcon, FolderIcon, LinkIcon } from "./AppIcon";
import {
  DOCK_APPS,
  fileOf,
  GRID_APPS,
  links,
  previewOf,
  projects,
  screenFor,
} from "./data";

const WIDGET =
  "relative overflow-hidden rounded-3xl text-left text-white ring-1 ring-white/15 transition active:brightness-75";

const IntroWidget = ({ onOpen }) => (
  <button
    type="button"
    className={`${WIDGET} flex min-h-38 w-full flex-col justify-between bg-white/12 p-5 backdrop-blur-2xl md:h-52 lg:h-64 md:min-w-0 md:flex-1 md:p-7 short:h-auto short:min-h-0 short:flex-none short:p-4`}
    onClick={(e) => onOpen("notes", e.currentTarget.getBoundingClientRect())}
  >
    <span className="text-xs font-semibold text-white/60 uppercase">
      {dayjs().format("dddd, MMMM D")}
    </span>
    <span className="font-georama">
      <span className="block text-base font-light text-white/85 md:text-xl">
        Hey, I'm Harshit! Welcome to my
      </span>
      <span className="block text-5xl leading-tight font-medium italic md:text-7xl short:text-4xl">
        Portfolio
      </span>
    </span>
  </button>
);

const FeaturedWidget = ({ project, onOpen }) => (
  <button
    type="button"
    className={`${WIDGET} flex h-52 lg:h-64 min-w-0 flex-1 flex-col bg-neutral-900`}
    onClick={(e) =>
      onOpen("safari", e.currentTarget.getBoundingClientRect(), {
        type: "project",
        item: project,
      })
    }
  >
    <img
      src={previewOf(fileOf(project, "img"))}
      alt=""
      className="min-h-0 w-full flex-1 object-cover object-top"
    />
    <span className="px-5 py-3">
      <span className="block text-xs font-semibold text-white/70 uppercase">
        Client work
      </span>
      <span className="block text-xl font-semibold">{project.name}</span>
    </span>
  </button>
);

const FolderOverlay = ({ folder, onClose, onOpenFile }) => (
  <div
    role="dialog"
    aria-label={folder.name}
    className="ios-fade absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/40 px-8 backdrop-blur-2xl"
    onClick={onClose}
  >
    <div className="ios-folder w-full max-w-sm">
      <h2 className="mb-5 text-center text-3xl font-semibold text-white short:mb-3 short:text-xl">
        {folder.name}
      </h2>
      <ul
        className="grid grid-cols-3 gap-x-3 gap-y-6 rounded-[2.25rem] bg-white/20 px-5 py-8 short:py-5"
        onClick={(e) => e.stopPropagation()}
      >
        {folder.children.map((file) => (
          <li key={file.id} className="min-w-0">
            <button
              type="button"
              className="flex w-full flex-col items-center gap-2 active:brightness-75"
              onClick={(e) =>
                onOpenFile(
                  file,
                  e.currentTarget.firstElementChild.getBoundingClientRect()
                )
              }
            >
              <img src={file.icon} alt="" className="size-15 object-contain" />
              <span className="line-clamp-2 w-full text-center text-xs font-medium break-words text-white">
                {file.name}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const APP_FOR_SCREEN = { note: "notes", image: "photos", resume: "resume" };

export const HomeScreen = ({ isTablet, folder }) => {
  const openApp = useMobileStore((state) => state.openApp);
  const openFolder = useMobileStore((state) => state.openFolder);
  const back = useMobileStore((state) => state.back);

  const open = (app, origin, root) => openApp(app, { origin, root });

  const openFile = (file, origin) => {
    if (file.fileType === "url") {
      window.open(file.href, "_blank", "noopener");
      return;
    }
    const screen = screenFor(file, folder.children);
    if (screen) open(APP_FOR_SCREEN[screen.type], origin, screen);
  };

  const featured = projects.at(-1);

  return (
    <div className="flex h-full flex-col pt-(--status-bar)">
      <div className="ios-scroll min-h-0 flex-1 px-5 pt-3 pb-6 md:px-14 md:pt-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-7 md:gap-12 short:flex-row short:gap-6">
          <div className="flex gap-6 short:w-64 short:shrink-0 short:items-start">
            <IntroWidget onOpen={open} />
            {isTablet && <FeaturedWidget project={featured} onOpen={open} />}
          </div>

          <div className="grid flex-1 grid-cols-4 gap-x-3 gap-y-5 md:grid-cols-6 md:gap-y-9 short:grid-cols-5 short:gap-y-4">
            {GRID_APPS.map((id) => (
              <AppIcon key={id} id={id} onOpen={open} />
            ))}
            {links.map((link) => (
              <LinkIcon key={link.id} link={link} />
            ))}
            {projects.map((project) => (
              <FolderIcon
                key={project.name}
                folder={project}
                onOpen={openFolder}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="shrink-0 px-3 pb-[calc(12px+env(safe-area-inset-bottom))] md:flex md:justify-center md:pb-5 short:flex short:justify-center short:pb-2">
        <div className="flex items-center justify-around rounded-[2rem] bg-white/20 px-3 py-3.5 backdrop-blur-2xl md:gap-5 md:px-4 md:py-3 short:gap-6 short:rounded-3xl short:py-2">
          {DOCK_APPS.map((id) => (
            <AppIcon key={id} id={id} onOpen={open} hideLabel />
          ))}
          {isTablet && (
            <>
              <span className="h-14 w-px bg-white/25" />
              {GRID_APPS.map((id) => (
                <AppIcon key={id} id={id} onOpen={open} hideLabel />
              ))}
            </>
          )}
        </div>
      </div>

      {folder && (
        <FolderOverlay folder={folder} onClose={back} onOpenFile={openFile} />
      )}
    </div>
  );
};
