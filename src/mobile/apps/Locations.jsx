import clsx from "clsx";
import { locations } from "@constants";
import { Group, Row } from "../Screen";

const SECTIONS = [
  { title: "Favourites", items: Object.values(locations) },
  { title: "Projects", items: locations.projects.children },
  { title: "Client Work", items: locations.clientwork.children },
];

export const Locations = ({ onSelect, activeItem }) =>
  SECTIONS.map(({ title, items }) => (
    <Group key={title} title={title}>
      {items.map((item) => (
        <Row
          key={item.name}
          icon={
            <img
              src={item.icon}
              alt=""
              className={clsx(
                "size-6 object-contain",
                // The line icons are blue, so turn them white on blue.
                item === activeItem &&
                  item.icon.endsWith(".svg") &&
                  "brightness-0 invert"
              )}
            />
          }
          label={item.name}
          detail={item.children.length}
          isActive={item === activeItem}
          onClick={() => onSelect({ type: "folder", item })}
        />
      ))}
    </Group>
  ));
