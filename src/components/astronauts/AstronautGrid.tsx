import { AstronautData } from "@/types";
import { AstronautCard } from "./AstronautCard";

interface AstronautGridProps {
  astronauts: AstronautData[];
}

export function AstronautGrid({ astronauts }: AstronautGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {astronauts.map((astronaut) => (
        <AstronautCard key={astronaut.id} astronaut={astronaut} />
      ))}
    </div>
  );
}
