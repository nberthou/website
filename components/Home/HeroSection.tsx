import Link from "next/link";
import { Button } from "../ui/button";

export const HeroSection = () => {
  return (
    <section className="w-full xl:w-2/3 flex flex-col py-8 px-4 sm:px-8 md:px-12">
      <div className="rounded-full px-3 py-1 bg-[#262626] text-primary text-xs tracking-widest uppercase mb-6 flex items-center gap-2 font-bold w-fit">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
        Disponible pour de nouveaux projets
      </div>
      <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-headline font-bold mb-4">
        Concevons votre prochain{" "}
        <span className="bg-linear-to-r from-[#ffd16c] to-primary bg-clip-text text-transparent">
          projet web
        </span>{" "}
        ensemble.
      </h1>
      <p className="text-lg sm:text-xl md:text-2xl text-secondary max-w-2xl leading-relaxed mb-10">
        Développeur Fullstack spécialisé dans la création d&apos;interfaces
        performantes et d&apos;architectures robustes. Je transforme vos idées
        complexes en solutions digitales élégantes.
      </p>
      <div className="md:flex md:flex-wrap gap-4">
        <Link href="/projects">
          <Button className="bg-linear-to-r from-[#ffd16c] to-primary text-on-primary font-bold px-8 py-6 rounded-sm flex items-center gap-2 transition-all active:scale-95 hover:shadow-[0_0_20px_rgba(253,192,3,0.3)] hover:cursor-pointer w-full md:w-auto mb-4 md:mb-0">
            Voir mes projets{" "}
          </Button>
        </Link>
        <Link href="/contact">
          <Button className="bg-[#262626] font-bold px-8 py-6 rounded-sm hover:bg-[#262626] transition-all border border-white/5 active:scale-95 hover:cursor-pointer w-full md:w-auto">
            Me contacter
          </Button>
        </Link>
      </div>
    </section>
  );
};
