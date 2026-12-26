import { useEffect } from "react";
import clsx from "clsx";
import { useMobileStore } from "@store/mobile";
import { AppFrame } from "./AppFrame";
import { HomeScreen } from "./HomeScreen";
import { StatusBar } from "./StatusBar";

const Mobile = ({ isTablet }) => {
  const nav = useMobileStore((state) => state.nav);
  const listen = useMobileStore((state) => state.listen);

  useEffect(() => listen(), [listen]);

  const isAppOpen = Boolean(nav.app);
  const topScreen = nav.path.at(-1) ?? nav.root;
  const isDarkText = isAppOpen && topScreen?.type !== "image";

  return (
    <main className="ios relative select-none">
      <div
        inert={isAppOpen}
        className={clsx(
          "absolute inset-0 transition duration-500 ease-out motion-reduce:transition-none",
          isAppOpen && "scale-90 opacity-0"
        )}
      >
        <HomeScreen isTablet={isTablet} folder={nav.folder} />
      </div>
      <AppFrame nav={nav} isTablet={isTablet} />
      <StatusBar isDark={isDarkText} />
    </main>
  );
};

export default Mobile;
