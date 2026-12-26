import clsx from "clsx";
import { BatteryFull, Signal, Wifi } from "lucide-react";
import { useNow } from "@hooks/useNow";

export const StatusBar = ({ isDark }) => {
  const now = useNow();

  return (
    <div
      className={clsx(
        "pointer-events-none absolute inset-x-0 top-0 z-30 flex h-(--status-bar) items-center justify-between px-7 transition-colors duration-300",
        isDark ? "text-black" : "text-white"
      )}
    >
      <time className="text-[15px] font-semibold tabular-nums">
        {now.format("h:mm")}
      </time>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <Signal size={16} strokeWidth={3} />
        <Wifi size={16} strokeWidth={2.75} />
        <BatteryFull size={22} strokeWidth={2} />
      </div>
    </div>
  );
};
