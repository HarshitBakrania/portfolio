import { use, useState } from "react";
import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { StackContext } from "./stackContext";

// A scrolling page whose large title shrinks into the bar, as in iOS.
export const Screen = ({
  title,
  action,
  children,
  isTitleInline = false,
  className = "bg-[#f2f2f7]",
}) => {
  const { backLabel, onBack } = use(StackContext);
  const [isScrolled, setIsScrolled] = useState(false);

  return (
    <div
      className={clsx("ios-scroll h-full", className)}
      onScroll={(e) => setIsScrolled(e.currentTarget.scrollTop > 36)}
    >
      <header
        className={clsx(
          "sticky top-0 z-10 border-b pt-(--status-bar) transition-colors duration-200",
          isScrolled
            ? "border-black/10 bg-[#f9f9f9]/85 backdrop-blur-xl"
            : "border-transparent"
        )}
      >
        <div className="grid h-11 grid-cols-[1fr_minmax(0,auto)_1fr] items-center gap-2 px-2">
          <button
            type="button"
            className="flex h-11 min-w-0 items-center text-[17px] text-[#007aff] active:opacity-40"
            onClick={onBack}
          >
            <ChevronLeft className="shrink-0" size={28} strokeWidth={2.25} />
            <span className="truncate">{backLabel}</span>
          </button>
          <span
            aria-hidden={!isTitleInline}
            className={clsx(
              "truncate text-[17px] font-semibold transition-opacity duration-200",
              !isTitleInline && !isScrolled && "opacity-0"
            )}
          >
            {title}
          </span>
          <div className="flex justify-end pr-2 text-[#007aff]">{action}</div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 pb-[calc(var(--home-bar)+24px)] md:px-8">
        {!isTitleInline && (
          <h1 className="pt-1 pb-4 text-[34px] leading-tight font-bold tracking-tight">
            {title}
          </h1>
        )}
        {children}
      </div>
    </div>
  );
};

export const Group = ({ title, children }) => (
  <section className="mb-7">
    {title && (
      <h2 className="px-4 pb-1.5 text-[13px] text-[#6c6c72] uppercase">
        {title}
      </h2>
    )}
    <ul className="overflow-hidden rounded-xl bg-white">{children}</ul>
  </section>
);

export const Row = ({ icon, label, detail, href, onClick, isActive }) => {
  const Tag = href ? "a" : "button";
  const props = href
    ? {
        href,
        ...(href.startsWith("http") && {
          target: "_blank",
          rel: "noopener noreferrer",
        }),
      }
    : { type: "button", onClick, "aria-current": isActive || undefined };

  return (
    <li className="group">
      <Tag
        {...props}
        className={clsx(
          "flex min-h-12 w-full items-center gap-3 pl-4 text-left text-[17px]",
          isActive ? "bg-[#007aff] text-white" : "active:bg-black/10"
        )}
      >
        {icon}
        <span className="flex min-h-12 min-w-0 flex-1 items-center gap-2 border-b border-black/10 pr-3 group-last:border-transparent">
          <span className="flex-1 truncate">{label}</span>
          {detail && (
            <span className={isActive ? "text-white/80" : "text-[#8a8a8e]"}>
              {detail}
            </span>
          )}
          <ChevronRight
            size={18}
            className={isActive ? "text-white/80" : "text-[#c4c4c7]"}
          />
        </span>
      </Tag>
    </li>
  );
};
