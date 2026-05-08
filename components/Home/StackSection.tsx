import { FC } from "react";
import { Cloud, Database, Pencil, SquareTerminal } from "lucide-react";

export const StackSection = () => {
  return (
    <section className="w-full flex flex-col md:flex-row items-start md:items-center justify-between bg-[#121212] py-16 px-4 sm:px-8 gap-8 md:gap-12">
      <div className="w-full md:w-1/3">
        <p className="text-xs uppercase tracking-[0.2rem] text-secondary mb-2">
          Maîtrise technique
        </p>
        <h2 className="font-header text-3xl font-bold tracking-tight">
          Outils & Écosystème
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full md:w-2/3">
        <StackCard
          title="Frontend"
          languages={["React", "Next.js", "TypeScript", "Vue.js"]}
          icon={<SquareTerminal size={24} />}
        ></StackCard>
        <StackCard
          title="Backend"
          languages={[
            "Node.js",
            "PostgreSQL",
            "MongoDB",
            "PHP",
            "Rails",
            "GraphQL",
          ]}
          icon={<Database size={24} />}
        ></StackCard>
        <StackCard
          title="DevOps"
          languages={["Docker", "AWS", "Github Actions"]}
          icon={<Cloud size={24} />}
        ></StackCard>
        <StackCard
          title="Design"
          languages={["Figma", "Illustrator", "Premiere Pro", "After Effects"]}
          icon={<Pencil size={24} />}
        ></StackCard>
      </div>
    </section>
  );
};

type StackCardProps = {
  title: string;
  languages: string[];
  icon?: React.ReactNode;
};

export const StackCard: FC<StackCardProps> = ({ title, languages, icon }) => {
  return (
    <div className="bg-[#1a1a1a] p-6 rounded-lg border border-white/5 hover:border-primary/20 transition-all group">
      <span className="text-primary">{icon}</span>
      <h3 className="font-header font-bold text-lg my-2">{title}</h3>
      <p className="text-sm">{languages.join(", ")}</p>
    </div>
  );
};
