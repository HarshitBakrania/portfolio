import { useMobileStore } from "@store/mobile";
import { screenFor } from "../data";
import { Screen } from "../Screen";
import { Locations } from "./Locations";

export const FilesScreen = () => {
  const push = useMobileStore((state) => state.push);

  return (
    <Screen title="Files">
      <Locations onSelect={push} />
    </Screen>
  );
};

export const FolderScreen = ({ item: folder }) => {
  const push = useMobileStore((state) => state.push);

  const openFile = (file) => {
    if (file.fileType === "url") {
      window.open(file.href, "_blank", "noopener");
      return;
    }
    const screen = screenFor(file, folder.children);
    if (screen) push(screen);
  };

  return (
    <Screen title={folder.name} className="bg-white">
      <ul className="grid grid-cols-3 gap-x-3 gap-y-7 pt-2 md:grid-cols-4">
        {folder.children.map((file) => (
          <li key={file.id} className="min-w-0">
            <button
              type="button"
              className="flex w-full flex-col items-center gap-2 active:opacity-50"
              onClick={() => openFile(file)}
            >
              <img src={file.icon} alt="" className="size-17 object-contain" />
              <span className="line-clamp-2 w-full text-center text-[13px] leading-tight break-words">
                {file.name}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Screen>
  );
};
