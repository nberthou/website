import { ProjectsList } from "../ProjectsList";

export const ProjectsSection = () => {
  return (
    <section className="w-full flex flex-col gap-12 py-16 px-8">
      <div>
        <p className="text-xs uppercase tracking-[0.2rem] text-secondary mb-2">
          Sélection de travaux
        </p>
        <h2 className="font-header text-4xl font-bold tracking-tight">
          Projets Marquants
        </h2>
      </div>
      <ProjectsList />
    </section>
  );
};
