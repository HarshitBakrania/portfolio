import { useCallback, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { useMobileStore } from "@store/mobile";
import { ScreenStack } from "./ScreenStack";
import { FilesSplitView } from "./apps/FilesSplitView";

const FULL_CLIP = "inset(0px 0px 0px 0px round 0px)";
const SWIPE_HOME_DISTANCE = 70;

const isMotionReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The frame shrunk and clipped to cover the icon it was launched from.
const iconState = (el, origin) => {
  const { offsetWidth: width, offsetHeight: height } = el;
  const rect = origin ?? {
    left: width / 2 - 30,
    top: height / 2 - 30,
    width: 60,
    height: 60,
  };
  const scale = Math.max(rect.width / width, rect.height / height);
  const right = width - rect.width / scale;
  const bottom = height - rect.height / scale;
  const radius = (Math.min(rect.width, rect.height) * 0.23) / scale;

  return {
    x: rect.left,
    y: rect.top,
    scale,
    clipPath: `inset(0px ${right}px ${bottom}px 0px round ${radius}px)`,
  };
};

const HomeIndicator = ({ frameRef, isLight }) => {
  const goHome = useMobileStore((state) => state.goHome);
  const startY = useRef(null);
  const hasDragged = useRef(false);

  const handleMove = (e) => {
    if (startY.current === null || isMotionReduced()) return;
    const el = frameRef.current;
    const offset = Math.min(0, e.clientY - startY.current);
    if (offset < -6) hasDragged.current = true;
    if (!hasDragged.current) return;
    const scale = Math.max(0.5, 1 + offset / el.offsetHeight);
    gsap.set(el, {
      x: (el.offsetWidth * (1 - scale)) / 2,
      y: 0,
      scale,
      clipPath: "inset(0px 0px 0px 0px round 40px)",
    });
  };

  const handleEnd = (e) => {
    if (startY.current === null) return;
    const distance = startY.current - e.clientY;
    startY.current = null;
    if (!hasDragged.current) return;
    if (e.type === "pointerup" && distance > SWIPE_HOME_DISTANCE) {
      goHome();
      return;
    }
    gsap.to(frameRef.current, {
      x: 0,
      y: 0,
      scale: 1,
      clipPath: FULL_CLIP,
      duration: 0.25,
      clearProps: "transform,clipPath",
    });
  };

  return (
    <button
      type="button"
      aria-label="Go to home screen"
      className="absolute inset-x-0 bottom-0 z-20 mx-auto flex h-(--home-bar) w-56 touch-none items-start justify-center pt-2.5"
      onClick={() => {
        // A drag ends in a click too, but has already been handled.
        if (!hasDragged.current) goHome();
        hasDragged.current = false;
      }}
      onPointerDown={(e) => {
        startY.current = e.clientY;
        hasDragged.current = false;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={handleMove}
      onPointerUp={handleEnd}
      onPointerCancel={handleEnd}
    >
      <span
        className={clsx(
          "h-[5px] w-34 rounded-full",
          isLight ? "bg-white" : "bg-black"
        )}
      />
    </button>
  );
};

const Frame = ({ nav, isOpen, isTablet, onClosed }) => {
  const frameRef = useRef(null);
  const { origin } = nav;

  useLayoutEffect(() => {
    const el = frameRef.current;
    const speed = isMotionReduced() ? 0 : 1;
    const timeline = gsap.timeline();

    if (isOpen) {
      timeline
        .fromTo(
          el,
          iconState(el, origin),
          {
            x: 0,
            y: 0,
            scale: 1,
            clipPath: FULL_CLIP,
            duration: 0.5 * speed,
            ease: "expo.out",
            clearProps: "transform,clipPath",
          },
          0
        )
        .fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.12 * speed }, 0);
    } else {
      if (!el.style.clipPath) gsap.set(el, { clipPath: FULL_CLIP });
      timeline
        .to(
          el,
          {
            ...iconState(el, origin),
            duration: 0.38 * speed,
            ease: "power3.out",
          },
          0
        )
        .to(el, { opacity: 0, duration: 0.18 * speed }, 0.16 * speed)
        .call(onClosed);
    }

    return () => timeline.kill();
  }, [isOpen, origin, onClosed]);

  const screens = [nav.root, ...nav.path];
  const isImage = screens.at(-1).type === "image";

  return (
    <div
      ref={frameRef}
      inert={!isOpen}
      className={clsx(
        "absolute inset-0 z-10 origin-top-left overflow-hidden bg-[#f2f2f7] text-black will-change-transform",
        !isOpen && "pointer-events-none"
      )}
    >
      {isTablet && nav.app === "finder" ? (
        <FilesSplitView screens={screens} />
      ) : (
        <ScreenStack screens={screens} />
      )}
      <HomeIndicator frameRef={frameRef} isLight={isImage} />
    </div>
  );
};

export const AppFrame = ({ nav, isTablet }) => {
  // Keeps the last app mounted while it animates back into its icon.
  const [shown, setShown] = useState(nav.app ? nav : null);
  if (nav.app && nav !== shown) setShown(nav);

  const handleClosed = useCallback(() => setShown(null), []);

  if (!shown) return null;

  return (
    <Frame
      key={shown.app}
      nav={shown}
      isOpen={Boolean(nav.app)}
      isTablet={isTablet}
      onClosed={handleClosed}
    />
  );
};
