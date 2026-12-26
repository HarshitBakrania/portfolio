import { locations } from "./index";

export const projects = [
  ...locations.projects.children,
  ...locations.clientwork.children,
];

export const fileOf = (project, fileType) =>
  project.children.find((file) => file.fileType === fileType);

export const kindOf = (project) =>
  locations.clientwork.children.includes(project) ? "Client work" : "Project";

export const previewOf = (image) => image?.previewUrl ?? image?.imageUrl;
