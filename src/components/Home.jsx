import { useState } from "react";
import { useGSAP } from "@gsap/react";
import { projects } from "@constants/projects";
import { useWindowStore } from "@store/window";
import clsx from "clsx";
import { Draggable } from "gsap/Draggable";

export const Home = () => {
  const openWindow = useWindowStore((state) => state.openWindow);
  const [selected, setSelected] = useState(null);

  const openFolder = (project) => openWindow("finder", { location: project });

  useGSAP(() => {
    Draggable.create(".folder", {
      bounds: "#home",
      cursor: "default",
      activeCursor: "default",
      zIndexBoost: false,
    });
  }, []);

  return (
    <section id="home">
      <ul>
        {projects.map((project) => (
          <li
            key={project.name}
            role="button"
            tabIndex={0}
            className={clsx(
              "folder",
              project.windowPosition,
              selected === project.name && "selected"
            )}
            onPointerDown={() => setSelected(project.name)}
            onFocus={() => setSelected(project.name)}
            onBlur={() => setSelected(null)}
            onDoubleClick={() => openFolder(project)}
            onKeyDown={(e) => e.key === "Enter" && openFolder(project)}
          >
            <img src="/images/folder.png" alt="" draggable="false" />
            <p>{project.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};
