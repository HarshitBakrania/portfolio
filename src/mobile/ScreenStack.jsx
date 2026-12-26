import { useState } from "react";
import clsx from "clsx";
import { useMobileStore } from "@store/mobile";
import { StackContext } from "./stackContext";
import { ContactScreen } from "./apps/Contact";
import { FilesScreen, FolderScreen } from "./apps/Files";
import { AboutScreen, NoteScreen } from "./apps/Notes";
import { ImageScreen, PhotosScreen } from "./apps/Photos";
import { ProjectScreen, ProjectsScreen } from "./apps/Projects";
import { ResumeScreen } from "./apps/Resume";
import { SkillsScreen } from "./apps/Skills";

const SCREENS = {
  about: { Component: AboutScreen, title: "About Me" },
  contact: { Component: ContactScreen, title: "Contact" },
  files: { Component: FilesScreen, title: "Files" },
  folder: { Component: FolderScreen },
  image: { Component: ImageScreen },
  note: { Component: NoteScreen },
  photos: { Component: PhotosScreen, title: "Gallery" },
  project: { Component: ProjectScreen },
  projects: { Component: ProjectsScreen, title: "Projects" },
  resume: { Component: ResumeScreen, title: "Resume" },
  skills: { Component: SkillsScreen, title: "Skills" },
};

const titleOf = (screen) => SCREENS[screen.type].title ?? screen.item.name;
const keyOf = (screen, index) => `${index}-${screen.type}-${titleOf(screen)}`;

export const ScreenStack = ({ screens }) => {
  const goHome = useMobileStore((state) => state.goHome);
  const back = useMobileStore((state) => state.back);

  // The popped screen stays mounted until it has finished sliding away.
  const [previous, setPrevious] = useState(screens);
  const [leaving, setLeaving] = useState(null);
  const signature = screens.map(keyOf).join("/");

  if (signature !== previous.map(keyOf).join("/")) {
    setPrevious(screens);
    setLeaving(
      screens.length < previous.length
        ? { screen: previous.at(-1), index: previous.length - 1 }
        : null
    );
  }

  const renderScreen = (screen, index, isLeaving) => {
    const { Component } = SCREENS[screen.type];
    const isImage = screen.type === "image";
    const enter = isImage ? "ios-fade" : "ios-push";
    const leave = isImage ? "ios-fade-out" : "ios-pop";

    return (
      <div
        key={isLeaving ? `leaving-${keyOf(screen, index)}` : keyOf(screen, index)}
        inert={isLeaving || index < screens.length - 1}
        className={clsx(
          "isolate inset-0",
          // Images cover the whole app, including the iPad sidebar.
          isImage ? "fixed z-10" : "absolute bg-[#f2f2f7]",
          isLeaving ? leave : index > 0 && enter
        )}
        onAnimationEnd={(e) => {
          if (isLeaving && e.target === e.currentTarget) setLeaving(null);
        }}
      >
        <StackContext
          value={
            index === 0
              ? { backLabel: "Home", onBack: goHome }
              : { backLabel: titleOf(screens[index - 1] ?? screens[0]), onBack: back }
          }
        >
          <Component item={screen.item} items={screen.items} />
        </StackContext>
      </div>
    );
  };

  return (
    <div className="absolute inset-0 overflow-hidden">
      {screens.map((screen, index) => renderScreen(screen, index, false))}
      {leaving && renderScreen(leaving.screen, leaving.index, true)}
    </div>
  );
};
