import { lazy, Suspense } from "react";
import { useDevice } from "@hooks/useDevice";

const Desktop = lazy(() => import("@components/Desktop"));
const Mobile = lazy(() => import("@mobile/Mobile"));

const App = () => {
  const device = useDevice();

  return (
    <Suspense fallback={null}>
      {device === "desktop" ? (
        <Desktop />
      ) : (
        <Mobile isTablet={device === "tablet"} />
      )}
    </Suspense>
  );
};

export default App;
