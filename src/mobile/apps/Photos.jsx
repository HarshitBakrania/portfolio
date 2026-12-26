import { use, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft } from "lucide-react";
import { useMobileStore } from "@store/mobile";
import { photos, previewOf } from "../data";
import { Screen } from "../Screen";
import { StackContext } from "../stackContext";

export const PhotosScreen = () => {
  const push = useMobileStore((state) => state.push);

  return (
    <Screen title="Gallery" className="bg-white">
      <ul className="-mx-4 grid grid-cols-2 gap-0.5 md:mx-0 md:grid-cols-3 md:gap-1">
        {photos.map((photo) => (
          <li key={photo.name}>
            <button
              type="button"
              aria-label={photo.name}
              className="block w-full active:opacity-70"
              onClick={() => push({ type: "image", item: photo, items: photos })}
            >
              <img
                src={previewOf(photo)}
                alt=""
                loading="lazy"
                className="aspect-square w-full bg-neutral-200 object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
    </Screen>
  );
};

const Slide = ({ photo, isActive }) => {
  const [hasFailed, setHasFailed] = useState(false);
  // GIFs are large, so only the one being looked at plays.
  const isAnimated = isActive && photo.imageUrl.endsWith(".gif");

  return (
    <li className="relative flex h-full w-full shrink-0 snap-center items-center justify-center">
      {hasFailed ? (
        <p className="text-white/60">Image unavailable</p>
      ) : (
        <img
          src={previewOf(photo)}
          alt={photo.name}
          className="size-full object-contain"
          onError={() => setHasFailed(true)}
        />
      )}
      {isAnimated && (
        <img
          src={photo.imageUrl}
          alt=""
          className="absolute inset-0 size-full object-contain"
        />
      )}
    </li>
  );
};

export const ImageScreen = ({ item, items }) => {
  const { onBack } = use(StackContext);
  const listRef = useRef(null);
  const start = Math.max(0, items.indexOf(item));
  const [index, setIndex] = useState(start);

  useLayoutEffect(() => {
    const list = listRef.current;
    list.scrollLeft = start * list.clientWidth;
  }, [start]);

  return (
    <div className="h-full bg-black text-white">
      <ul
        ref={listRef}
        className="ios-scroll flex h-full snap-x snap-mandatory overflow-x-auto"
        onScroll={({ currentTarget: list }) =>
          setIndex(Math.round(list.scrollLeft / list.clientWidth))
        }
      >
        {items.map((photo, i) => (
          <Slide key={photo.name} photo={photo} isActive={i === index} />
        ))}
      </ul>
      <div className="absolute inset-x-0 top-0 grid grid-cols-[1fr_minmax(0,auto)_1fr] items-center bg-gradient-to-b from-black/70 to-transparent px-3 pt-(--status-bar) pb-4">
        <button
          type="button"
          aria-label="Back"
          className="flex size-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-xl active:opacity-50"
          onClick={onBack}
        >
          <ChevronLeft size={26} />
        </button>
        <p className="truncate text-[15px] font-semibold">
          {items[index]?.name}
        </p>
        {items.length > 1 && (
          <p className="pr-2 text-right text-[13px] text-white/70">
            {index + 1} of {items.length}
          </p>
        )}
      </div>
    </div>
  );
};
