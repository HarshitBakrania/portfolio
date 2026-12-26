import { Bullets } from "@components/Bullets";
import { Screen } from "../Screen";
import { fileOf, kindOf, previewOf, projects, screenFor } from "../data";
import { useMobileStore } from "@store/mobile";

const OpenButton = ({ href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="shrink-0 rounded-full bg-[#007aff] px-5 py-1.5 text-[15px] font-bold text-white active:opacity-60"
  >
    Open
  </a>
);

export const ProjectsScreen = () => {
  const push = useMobileStore((state) => state.push);

  return (
    <Screen title="Projects">
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.name}>
            <button
              type="button"
              className="block w-full overflow-hidden rounded-2xl bg-white text-left shadow-sm transition active:scale-[0.98]"
              onClick={() => push({ type: "project", item: project })}
            >
              <img
                src={previewOf(fileOf(project, "img"))}
                alt=""
                loading="lazy"
                className="aspect-video w-full bg-neutral-200 object-cover"
              />
              <span className="block p-4">
                <span className="block text-xs font-semibold text-[#6c6c72] uppercase">
                  {kindOf(project)}
                </span>
                <span className="block text-xl font-bold">{project.name}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Screen>
  );
};

export const ProjectScreen = ({ item: project }) => {
  const push = useMobileStore((state) => state.push);
  const image = fileOf(project, "img");
  const url = fileOf(project, "url");

  return (
    <Screen title={project.name} isTitleInline className="bg-white">
      <div className="flex items-center gap-4 pt-3 pb-5">
        <div className="min-w-0 flex-1">
          <h1 className="text-[26px] leading-tight font-bold">{project.name}</h1>
          <p className="text-[15px] text-[#6c6c72]">{kindOf(project)}</p>
        </div>
        {url && <OpenButton href={url.href} />}
      </div>
      {image && (
        <button
          type="button"
          aria-label={`View ${image.name}`}
          className="mb-6 block w-full overflow-hidden rounded-xl ring-1 ring-black/10"
          onClick={() => push(screenFor(image))}
        >
          <img src={previewOf(image)} alt="" className="w-full" />
        </button>
      )}
      <Bullets items={fileOf(project, "txt")?.description} />
    </Screen>
  );
};
