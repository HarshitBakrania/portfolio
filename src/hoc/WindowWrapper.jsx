import { useEffect, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useWindowStore } from "@store/window";

gsap.registerPlugin(Draggable);

const EDGE = 8;
const GRABBABLE = 120;

const speed = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;

// Free space around the window: the desktop minus the menu bar and the dock.
const roomFor = (el) => {
  const desktop = el.parentElement;
  const dockSpace = parseFloat(
    getComputedStyle(desktop).getPropertyValue("--dock-space")
  );
  return {
    x: desktop.clientWidth - el.offsetWidth - EDGE * 2,
    y: desktop.clientHeight - dockSpace - el.offsetHeight - EDGE * 2,
  };
};

const keepVisible = (el, { x, y }) => {
  const room = roomFor(el);
  return {
    x: Math.max(EDGE, Math.min(x, room.x + EDGE)),
    y: Math.max(EDGE, Math.min(y, room.y + EDGE)),
  };
};

// `placement` is where the window first opens, as fractions of the free space.
export const WindowWrapper = (Component, windowKey, placement) => {
  const Wrapped = (props) => {
    const focusWindow = useWindowStore((state) => state.focusWindow);
    const toggleMaximize = useWindowStore((state) => state.toggleMaximize);
    const { isOpen, isMinimized, isMaximized, zIndex, data } = useWindowStore(
      (state) => state.windows[windowKey]
    );

    const windowRef = useRef(null);
    const position = useRef(null);
    const status = useRef("closed");
    const draggable = useRef(null);

    // Content (such as the resume PDF) only loads once it is first needed.
    const [hasOpened, setHasOpened] = useState(isOpen);
    if (isOpen && !hasOpened) setHasOpened(true);

    useLayoutEffect(() => {
      const el = windowRef.current;
      const previous = status.current;
      const next = !isOpen ? "closed" : isMinimized ? "minimized" : "open";
      status.current = next;
      if (next === previous) return;

      gsap.killTweensOf(el);
      const hide = () => gsap.set(el, { display: "none" });

      if (next === "open") {
        gsap.set(el, { display: "flex" });
        if (previous === "closed") {
          const room = roomFor(el);
          position.current = keepVisible(el, {
            x: EDGE + room.x * placement.x,
            y: EDGE + room.y * placement.y,
          });
          gsap.fromTo(
            el,
            { ...position.current, scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.28 * speed(), ease: "power3.out" }
          );
        } else {
          const target = isMaximized ? { x: 0, y: 0 } : position.current;
          gsap.to(el, {
            ...target,
            scale: 1,
            opacity: 1,
            duration: 0.4 * speed(),
            ease: "power3.out",
          });
        }
      } else if (next === "minimized") {
        const icon = document.querySelector(`[data-dock="${windowKey}"]`);
        const desktop = el.parentElement.getBoundingClientRect();
        const rect = icon?.getBoundingClientRect() ?? {
          left: desktop.width / 2,
          top: desktop.bottom,
          width: 0,
          height: 0,
        };
        gsap.to(el, {
          x: rect.left + rect.width / 2 - desktop.left - el.offsetWidth / 2,
          y: rect.top + rect.height / 2 - desktop.top - el.offsetHeight / 2,
          scale: 0.05,
          opacity: 0,
          duration: 0.4 * speed(),
          ease: "power2.in",
          onComplete: hide,
        });
      } else {
        gsap.to(el, {
          scale: 0.94,
          opacity: 0,
          duration: 0.15 * speed(),
          onComplete: hide,
        });
      }
    }, [isOpen, isMinimized, isMaximized]);

    useLayoutEffect(() => {
      if (status.current !== "open" || !position.current) return;
      if (isMaximized) draggable.current?.disable();
      else draggable.current?.enable();
      gsap.to(windowRef.current, {
        ...(isMaximized ? { x: 0, y: 0 } : position.current),
        duration: 0.28 * speed(),
        ease: "power2.out",
        overwrite: "auto",
      });
    }, [isMaximized]);

    useEffect(() => {
      const el = windowRef.current;
      if (!hasOpened) return;

      const [instance] = Draggable.create(el, {
        type: "x,y",
        trigger: el.querySelector(".window-header"),
        cursor: "default",
        activeCursor: "default",
        zIndexBoost: false,
        onDragEnd() {
          position.current = { x: this.x, y: this.y };
        },
      });
      draggable.current = instance;

      // Runs when the content or browser changes size, so that a window never
      // grows, or is left, off-screen.
      const refit = () => {
        const { isMaximized: isFilling } =
          useWindowStore.getState().windows[windowKey];
        if (status.current !== "open" || !position.current) return;

        const desktop = el.parentElement;
        instance.applyBounds({
          minX: GRABBABLE - el.offsetWidth,
          maxX: desktop.clientWidth - GRABBABLE,
          minY: 0,
          maxY: desktop.clientHeight - GRABBABLE,
        });
        if (isFilling || instance.isDragging) return;
        position.current = keepVisible(el, position.current);
        gsap.set(el, position.current);
      };

      const observer = new ResizeObserver(refit);
      observer.observe(el);
      observer.observe(el.parentElement);

      return () => {
        observer.disconnect();
        instance.kill();
        draggable.current = null;
      };
    }, [hasOpened]);

    return (
      <section
        id={windowKey}
        ref={windowRef}
        inert={!isOpen || isMinimized}
        style={{ zIndex, display: "none" }}
        className={clsx("window", isMaximized && "maximized")}
        onPointerDown={() => focusWindow(windowKey)}
        onDoubleClick={(e) => {
          const isHeader = e.target.closest(".window-header");
          if (isHeader && !e.target.closest("button, a")) {
            toggleMaximize(windowKey);
          }
        }}
      >
        {hasOpened && <Component {...props} windowData={data} />}
      </section>
    );
  };

  Wrapped.displayName = `WindowWrapper(${
    Component.displayName || Component.name || "Component"
  })`;

  return Wrapped;
};
