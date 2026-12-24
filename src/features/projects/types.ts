export type ProjectImage = {
  url: string;
  alt: string;
  fit?: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  tools: string[];
  image: ProjectImage;
  live: string;
  code: string;
};

export type ProjectAction = {
  title: string;
  classes: string;
  icon: string;
  type: "code" | "live";
};

export type ProjectLinks = Record<ProjectAction["type"], string>;
