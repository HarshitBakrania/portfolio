import { locations } from "@constants";
import { useMobileStore } from "@store/mobile";
import { ScreenStack } from "../ScreenStack";
import { Locations } from "./Locations";

// iPad: locations stay in a sidebar beside the open folder.
export const FilesSplitView = ({ screens }) => {
  const setRoot = useMobileStore((state) => state.setRoot);
  const [root, ...path] = screens;
  const folder =
    root.type === "files" ? { type: "folder", item: locations.projects } : root;

  return (
    <div className="flex h-full">
      <aside className="ios-scroll w-72 shrink-0 border-r border-black/10 px-3 pt-[calc(var(--status-bar)+12px)] pb-(--home-bar)">
        <h1 className="px-4 pb-4 text-3xl font-bold tracking-tight">Files</h1>
        <Locations onSelect={setRoot} activeItem={folder.item} />
      </aside>
      <div className="relative min-w-0 flex-1">
        <ScreenStack screens={[folder, ...path]} />
      </div>
    </div>
  );
};
