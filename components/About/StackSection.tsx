import { TechType, type Tech } from "@/types";
import { TechBadge } from "../TechBadge";
export const StackSection = () => {
  const stack: Tech[] = [
    {
      name: "React",
      type: TechType.FRONTEND,
    },
    {
      name: "Typescript",
      type: TechType.MIXED,
    },
    {
      name: "Node.js",
      type: TechType.BACKEND,
    },
    {
      name: "Nest.js",
      type: TechType.BACKEND,
    },
    {
      name: "Next.js",
      type: TechType.FRONTEND,
    },
    {
      name: "Tailwind CSS",
      type: TechType.FRONTEND,
    },
    {
      name: "Docker",
      type: TechType.DEVOPS,
    },
    {
      name: "WordPress",
      type: TechType.MIXED,
    },
    {
      name: "PHP",
      type: TechType.BACKEND,
    },
    {
      name: "Laravel",
      type: TechType.BACKEND,
    },
    {
      name: "Symfony",
      type: TechType.BACKEND,
    },
    {
      name: "MySQL",
      type: TechType.BACKEND,
    },
    {
      name: "MongoDB",
      type: TechType.BACKEND,
    },
    {
      name: "PostgreSQL",
      type: TechType.BACKEND,
    },
    {
      name: "Redis",
      type: TechType.BACKEND,
    },
    {
      name: "GraphQL",
      type: TechType.MIXED,
    },
    {
      name: "Vue.js",
      type: TechType.FRONTEND,
    },
    {
      name: "Git",
      type: TechType.DEVOPS,
    },
    {
      name: "Github Actions",
      type: TechType.DEVOPS,
    },
    {
      name: "AWS",
      type: TechType.DEVOPS,
    },
    {
      name: "Figma",
      type: TechType.DESIGN,
    },
    { name: "Adobe XD", type: TechType.DESIGN },
    { name: "Illustrator", type: TechType.DESIGN },
    { name: "Premiere Pro", type: TechType.DESIGN },
    { name: "After Effects", type: TechType.DESIGN },
    { name: "Blender", type: TechType.DESIGN },
  ];

  return (
    <section className="py-16 px-8 bg-[#121212]">
      <div>
        <h2 className="text-primary font-bold tracking-[0.2em] uppercase text-xs">
          Stack technique
        </h2>
        <div className="w-full flex items-center justify-between">
          <h1 className="text-3xl font-bold font-heading mt-2">Compétences</h1>
          <p className="text-secondary text-sm">
            Un ensemble d&apos;outils modernes sélectionnés pour leur
            performance et leur scalabilité.
          </p>
        </div>
      </div>
      <div className="flex flex-row items-center flex-wrap gap-4 mt-8">
        {stack.map((tech) => (
          <TechBadge key={tech.name} tech={tech} />
        ))}
      </div>
    </section>
  );
};
