import { ExternalLink, Lock } from "lucide-react";
import { Bullets } from "@components/Bullets";
import { HistoryButtons } from "@components/HistoryButtons";
import { WindowControls } from "@components/WindowControls";
import { fileOf, kindOf, previewOf, projects } from "@constants/projects";
import { WindowWrapper } from "@hoc/WindowWrapper";
import { useHistory } from "@hooks/useHistory";
import { useWindowStore } from "@store/window";

const StartPage = ({ onOpen }) => (
  <>
    <h1 className="mb-5 text-2xl font-bold">Projects</h1>
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-5">
      {projects.map((project) => (
        <li key={project.name}>
          <button
            type="button"
            className="group block w-full cursor-pointer text-left"
            onClick={() => onOpen(project)}
          >
            <img
              src={previewOf(fileOf(project, "img"))}
              alt=""
              className="aspect-video w-full rounded-lg bg-gray-200 object-cover shadow-md ring-1 ring-black/10 transition duration-200 group-hover:shadow-xl group-hover:brightness-105"
            />
            <span className="mt-2.5 block text-sm font-semibold">
              {project.name}
            </span>
            <span className="block text-xs text-gray-500">{kindOf(project)}</span>
          </button>
        </li>
      ))}
    </ul>
  </>
);

const ProjectPage = ({ project }) => {
  const openWindow = useWindowStore((state) => state.openWindow);
  const image = fileOf(project, "img");
  const url = fileOf(project, "url");

  return (
    <article className="mx-auto max-w-2xl">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{project.name}</h1>
          <p className="text-sm text-gray-500">{kindOf(project)}</p>
        </div>
        {url && (
          <a
            href={url.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md bg-[#007aff] px-3.5 py-1.5 text-sm font-medium text-white hover:brightness-110"
          >
            Visit <ExternalLink size={14} />
          </a>
        )}
      </div>
      {image && (
        <button
          type="button"
          aria-label={`View ${image.name}`}
          className="mb-6 block w-full overflow-hidden rounded-lg shadow-md ring-1 ring-black/10"
          onClick={() => openWindow("imgfile", image)}
        >
          <img src={previewOf(image)} alt="" className="w-full" />
        </button>
      )}
      <Bullets
        items={fileOf(project, "txt")?.description}
        className="text-[15px] text-gray-800"
      />
    </article>
  );
};

const Safari = ({ windowData }) => {
  const history = useHistory(null, windowData);
  const project = history.current;

  return (
    <>
      <header className="window-header">
        <WindowControls target="safari" />
        <HistoryButtons history={history} />
        <div className="mx-auto flex h-7 w-full max-w-sm items-center justify-center gap-1.5 rounded-md bg-gray-200/80 px-3 text-xs text-gray-700">
          <Lock size={11} className="shrink-0" />
          <span className="truncate">{project?.name ?? "Projects"}</span>
        </div>
        <div className="w-24 shrink-0" />
      </header>
      <div
        key={project?.name ?? "start"}
        className="min-h-0 flex-1 overflow-y-auto bg-[#f7f7f8] p-7"
      >
        {project ? (
          <ProjectPage project={project} />
        ) : (
          <StartPage onOpen={history.visit} />
        )}
      </div>
    </>
  );
};

export const SafariWindow = WindowWrapper(Safari, "safari", { x: 0.55, y: 0.4 });
