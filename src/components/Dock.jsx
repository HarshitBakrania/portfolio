import { Tooltip } from "react-tooltip";
import { dockApps, locations } from "@constants";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import { useWindowStore } from "@store/window";

// Windows without a dock app of their own; they appear here when minimized.
const DOCUMENTS = [
  { id: "resume", name: "Resume", icon: "pdf.png" },
  { id: "txtfile", name: "Text file", icon: "txt.png" },
  { id: "imgfile", name: "Image", icon: "image.png" },
];

export const Dock = () => {
  const dockRef = useRef(null);
  const { openWindow, focusWindow, windows } = useWindowStore();

  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock) return;

    // Queried each time, as minimized windows come and go.
    const getIcons = () => dock.querySelectorAll(".dock-icon");

    const animateIcons = (mouseX) => {
      const { left } = dock.getBoundingClientRect();

      getIcons().forEach((icon) => {
        const { left: iconLeft, width } = icon.getBoundingClientRect();
        const center = iconLeft - left + width / 2;
        const distance = Math.abs(mouseX - center);
        const intensity = Math.exp(-(distance ** 2.5) / 10000);

        gsap.to(icon, {
            scale: 1 + 0.25 * intensity,
            y: -15 * intensity,
            duration: 0.25,
            ease: 'power1.out'
        })
      });
    };

    const handleMouseMovement = (e) =>{
        const { left } = dock.getBoundingClientRect();

        animateIcons(e.clientX - left);
    };

    const resetIcons = () =>{
        getIcons().forEach((icon) => gsap.to(icon, {
            scale: 1,
            y:0,
            duration: 0.3,
            ease: 'power1.out'
        }));
    };
    dock.addEventListener("mousemove", handleMouseMovement);
    dock.addEventListener("mouseleave", resetIcons);

    return () =>{
        dock.removeEventListener("mousemove", handleMouseMovement);
        dock.removeEventListener("mouseleave", resetIcons);
    }
  }, []);

  const launchApp = ({ id }) => {
    if (id === "trash") {
      openWindow("finder", { location: locations.trash });
    } else if (windows[id].isOpen) {
      focusWindow(id);
    } else {
      openWindow(id, id === "finder" ? { location: locations.about } : null);
    }
  };

  const minimized = DOCUMENTS.filter(({ id }) => windows[id].isMinimized);

  const renderIcon = (app, onClick) => (
    <div key={app.id} className="relative flex justify-center">
      <button
        type="button"
        className="dock-icon"
        aria-label={app.name}
        data-dock={app.id}
        data-tooltip-id="dock-tooltip"
        data-tooltip-content={app.name}
        data-tooltip-delay-show={150}
        disabled={app.canOpen === false}
        onClick={onClick}
      >
        <img
          src={`/images/${app.icon}`}
          alt=""
          draggable="false"
          className={clsx(app.canOpen === false && "opacity-40")}
        />
      </button>
      {app.id !== "photos" && windows[app.id]?.isOpen && (
        <span className="running" />
      )}
    </div>
  );

  return (
    <section id="dock">
      <div ref={dockRef} className="dock-container">
        {dockApps
          .filter(({ id }) => id !== "trash")
          .map((app) => renderIcon(app, () => launchApp(app)))}
        <span className="separator" />
        {minimized.map((doc) => renderIcon(doc, () => focusWindow(doc.id)))}
        {dockApps
          .filter(({ id }) => id === "trash")
          .map((app) => renderIcon(app, () => launchApp(app)))}
        <Tooltip id="dock-tooltip" place="top" className="tooltip" />
      </div>
    </section>
  );
};
