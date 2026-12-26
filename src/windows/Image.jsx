import { WindowHeader } from "@components/WindowHeader";
import { WindowWrapper } from "@hoc/WindowWrapper";

const Image = ({ windowData }) => {
  if (!windowData) return null;
  const { name, imageUrl } = windowData;

  return (
    <>
      <WindowHeader target="imgfile" title={name} />
      <div className="flex min-h-0 flex-1 bg-neutral-900">
        <img
          key={imageUrl}
          src={imageUrl}
          alt={name}
          className="min-h-0 w-full object-contain"
        />
      </div>
    </>
  );
};

export const ImageWindow = WindowWrapper(Image, "imgfile", { x: 0.5, y: 0.4 });
