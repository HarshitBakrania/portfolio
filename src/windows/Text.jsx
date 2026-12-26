import { Bullets } from "@components/Bullets";
import { WindowHeader } from "@components/WindowHeader";
import { WindowWrapper } from "@hoc/WindowWrapper";

const Text = ({ windowData }) => {
  if (!windowData) return null;
  const { name, image, description, subtitle } = windowData;

  return (
    <>
      <WindowHeader target="txtfile" title={name} />

      <div key={name} className="space-y-6 overflow-y-auto bg-white p-5">
        {image && <img src={image} alt="" className="h-auto w-full rounded" />}
        {subtitle && <h3 className="text-lg font-semibold">{subtitle}</h3>}
        <Bullets items={description} className="text-base text-gray-800" />
      </div>
    </>
  );
};

export const TextWindow = WindowWrapper(Text, "txtfile", { x: 0.8, y: 0.35 });
