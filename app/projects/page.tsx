import { ProjectsList } from "@/components/ProjectsList";

export default function Projects() {
  return (
    <div className="py-6 px-8 w-full flex flex-col items-start gap-8">
      <div className="flex items-center gap-4">
        <div className="h-px w-12 bg-primary" />
        <h1 className="text-primary text-sm tracking-[0.2rem] uppercase">
          Portfolio
        </h1>
      </div>
      <div className="flex flex-col gap-6">
        <h1 className="font-header text-7xl font-bold tracking-tight mt-0">
          Mes réalisations
        </h1>
        <p className="text-secondary text-lg w-2/3">
          Découvrez une sélection de projets qui illustrent ma passion pour le
          développement web et ma capacité à transformer des idées en
          expériences numériques captivantes.
        </p>
      </div>
      <section className="w-full flex flex-col gap-12 py-16 px-8">
        <ProjectsList />
      </section>
    </div>
  );
}
