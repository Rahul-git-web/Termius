import { Metadata } from "next";
import { getAllPlanets } from "@/data/planets";
import { PageContainer } from "@/components/layout/PageContainer";
import { PlanetHero } from "@/components/planets/PlanetHero";
import { PlanetExplorerClient } from "@/components/planets/PlanetExplorerClient";

export const metadata: Metadata = {
  title: "Planets Explorer",
  description:
    "Comprehensive astrophysical surveys, surface properties, orbital parameters, and atmospheric telemetry for all eight primary planets orbiting our Sun.",
};

export default function PlanetsPage() {
  const planets = getAllPlanets();
  const totalCount = planets.length;
  const terrestrialCount = planets.filter((p) => p.type === "Terrestrial").length;
  const giantCount = planets.filter(
    (p) => p.type === "Gas Giant" || p.type === "Ice Giant"
  ).length;

  return (
    <PageContainer>
      <div className="space-y-10">
        <PlanetHero
          totalCount={totalCount}
          terrestrialCount={terrestrialCount}
          giantCount={giantCount}
        />
        <PlanetExplorerClient initialPlanets={planets} />
      </div>
    </PageContainer>
  );
}
