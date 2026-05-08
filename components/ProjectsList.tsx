import Link from "next/link";
import path from "path";
import { Card, CardHeader, CardContent, CardAction } from "./ui/card";
import Image from "next/image";
import { TechBadge } from "./TechBadge";
import { TechType, type Project } from "@/types";

export const ProjectsList = () => {
  const projects: Project[] = [
    {
      name: "Les choses de la vie",
      image: "leschosesdelavie.png",
      description:
        "Les choses de la vie est une entreprise de services à la personne. Le site web, réalisé sous Wordpress, permet de lister les activités proposées par l'entreprise, de voir sa zone d'action ainsi de la contacter.",
      stack: [
        { name: "WordPress", type: TechType.BACKEND },
        { name: "PHP", type: TechType.BACKEND },
        { name: "MySQL", type: TechType.BACKEND },
      ],
      link: "https://les-choses-de-la-vie.fr/",
    },
    {
      name: "Aztro",
      image: "",
      description:
        "Aztro est un bot Twitch et Discord qui a pour but de favoriser les interactions sur les deux canaux de discussions. Il offre un système de monnaie virtuelle (étoiles), ainsi que d'autres outils, tels que des jeux ou des outils pour le streamer et/ou ses modérateurs.",
      stack: [
        { name: "Node.js", type: TechType.BACKEND },
        { name: "Typescript", type: TechType.FRONTEND },
        { name: "MongoDB", type: TechType.BACKEND },
      ],
    },
    {
      name: "Choixpeau magique",
      image: "choixpeau.png",
      description:
        "Le choixpeau magique permet de répartir les élèves d'une classe dans les différentes maisons de l'univers de Harry Potter. Il permet également d'attribuer des affinités entre les élèves pour éviter de les répartir dans la même maison, ou, au contraire, de les répartir ensemble.",
      stack: [
        { name: "React", type: TechType.FRONTEND },
        { name: "Typescript", type: TechType.FRONTEND },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
      {projects.map((project) => (
        <Card key={project.name} className="pt-0 relative w-full ">
          <Link
            href={project.link || "#"}
            className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
          >
            <div className="relative inset-0 z-30 aspect-video bg-black/35">
              {project.image && (
                <Image
                  src={path.join("/images/projects/", project.image)}
                  alt={project.name}
                  fill
                  className="object-cover relative z-20 aspect-video hover:scale-105 transition-all duration-300"
                />
              )}
            </div>
            <CardHeader className="font-heading mt-4 font-bold">
              <h3 className="text-2xl sm:text-3xl leading-tight text-balance">
                {project.name}
              </h3>
              <CardAction className="col-start-1 row-start-2 row-span-1 self-auto justify-self-start  mt-1 mb-4 flex flex-wrap gap-1.5 sm:gap-2">
                {project.stack.map((tech) => (
                  <TechBadge key={tech.name} tech={tech} />
                ))}
              </CardAction>
            </CardHeader>
            <CardContent className="text-secondary">
              {project.description}
            </CardContent>
          </Link>
        </Card>
      ))}
    </div>
  );
};
