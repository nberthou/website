import { AtSign, BriefcaseBusiness, Code } from "lucide-react";

export const InfosSection = () => {
  return (
    <div className="w-full md:w-1/3 md:pl-12 mt-8 md:mt-0">
      <div className="group mb-15">
        <h2 className="text-xs uppercase text-secondary font-bold tracking-widest">
          Communication directe
        </h2>
        <div className="flex items-center mt-4 w-full max-w-sm gap-4">
          <div className="p-2.5 bg-[#262626] w-auto rounded-lg">
            <AtSign size={20} className="text-primary" />
          </div>
          <p className="font-bold font-heading text-xl hover:text-primary transition-colors">
            contact@azgold.fr
          </p>
        </div>
      </div>
      <div className="group mb-15">
        <h2 className="text-xs uppercase text-secondary font-bold tracking-widest">
          Réseau professionnel
        </h2>
        <div className="flex items-center mt-4 w-full max-w-sm gap-4">
          <div className="p-2.5 bg-[#262626] w-auto rounded-lg">
            <BriefcaseBusiness size={20} className="text-primary" />
          </div>
          <p className="font-bold font-heading text-xl hover:text-primary transition-colors">
            linkedin.com/in/nberthou
          </p>
        </div>
      </div>
      <div className="group mb-15">
        <h2 className="text-xs uppercase text-secondary font-bold tracking-widest">
          Open Source
        </h2>
        <div className="flex items-center mt-4 w-full max-w-sm gap-4">
          <div className="p-2.5 bg-[#262626] w-auto rounded-lg">
            <Code size={20} className="text-primary" />
          </div>
          <p className="font-bold font-heading text-xl hover:text-primary transition-colors">
            github.com/nberthou
          </p>
        </div>
      </div>
    </div>
  );
};
