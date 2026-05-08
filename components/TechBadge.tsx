import React from "react";
import { Badge } from "./ui/badge";
import { Tech, TechType } from "@/types";

export const TechBadge: React.FC<{ tech: Tech }> = ({ tech }) => {
  const techColors: Record<TechType, string> = {
    [TechType.FRONTEND]: "bg-blue-500",
    [TechType.BACKEND]: "bg-green-500",
    [TechType.DEVOPS]: "bg-red-500",
    [TechType.DESIGN]: "bg-purple-500",
    [TechType.MIXED]: "bg-[#ffc107]",
  };
  return (
    <Badge className="text-xs sm:text-sm bg-[#1a1a1a] text-secondary border border-white/5 flex items-center gap-1.5 sm:gap-2 px-2 py-1">
      <span
        className={`w-2 h-2 rounded-full ${techColors[tech.type]} animate-pulse`}
      />
      {tech.name}
    </Badge>
  );
};
