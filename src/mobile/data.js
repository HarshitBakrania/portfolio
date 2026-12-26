import { locations, socials } from "@constants";
import { fileOf, kindOf, previewOf, projects } from "@constants/projects";

export { fileOf, kindOf, previewOf, projects };

export const photos = projects
  .map((project) => fileOf(project, "img"))
  .filter(Boolean);

export const aboutFile = locations.about.children[0];

// Full-bleed brand icons, used in place of the glyph + colour on desktop.
const BRAND_ICONS = {
  Github: "/icons/apps/github.svg",
  "Twitter/X": "/icons/apps/x.svg",
};

export const links = socials
  .filter(({ link }) => link)
  .map((social) => ({
    ...social,
    bg: social.text === "LinkedIn" ? "#0a66c2" : social.bg,
    art: BRAND_ICONS[social.text],
  }));

export const APPS = {
  finder: { name: "Files", art: "/icons/apps/files.svg" },
  safari: { name: "Projects", icon: "/images/safari.png" },
  terminal: { name: "Skills", icon: "/images/terminal.png" },
  contact: { name: "Contact", icon: "/images/contact.png" },
  photos: { name: "Gallery", icon: "/images/photos.png" },
  notes: { name: "About Me", art: "/icons/apps/notes.svg" },
  resume: { name: "Resume", art: "/icons/apps/pdf.svg" },
};

export const DOCK_APPS = ["safari", "finder", "photos", "contact"];
export const GRID_APPS = ["notes", "resume", "terminal"];

// What tapping a file does: open a link, or give the app/screen that shows it.
export const screenFor = (item, siblings = []) => {
  if (item.kind === "folder") return { type: "folder", item };
  if (item.fileType === "txt") return { type: "note", item };
  if (item.fileType === "pdf") return { type: "resume", item };
  if (item.fileType === "img") {
    const images = siblings.filter((file) => file.fileType === "img");
    return { type: "image", item, items: images.length ? images : [item] };
  }
  return null;
};
