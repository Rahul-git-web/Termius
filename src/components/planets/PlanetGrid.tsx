import { PlanetData } from "@/types";
import { PlanetCard } from "@/components/planets/PlanetCard";

interface PlanetGridProps {
  planets: PlanetData[];
}

export function PlanetGrid({ planets }: PlanetGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {planets.map((planet) => (
        <PlanetCard key={planet.id} planet={planet} />
      ))}
    </div>
  );
}
