export type Project = {
  name: string;
  image: string;
  description: string;
  stack: Tech[];
  link?: string;
};

export enum TechType {
  FRONTEND = "FRONTEND",
  BACKEND = "BACKEND",
  DEVOPS = "DEVOPS",
  DESIGN = "DESIGN",
  MIXED = "MIXED",
}

export type Tech = {
  name: string;
  type: TechType;
};

export type MenuItem = {
  name: string;
  href: string;
};
