import { Metadata } from "next";
import { getAllGalaxies } from "@/data/galaxies";
import { PageContainer } from "@/components/layout/PageContainer";
import { GalaxyHero } from "@/components/galaxies/GalaxyHero";
import { GalaxyExplorerClient } from "@/components/galaxies/GalaxyExplorerClient";

export const metadata: Metadata = {
  title: "Galaxy Explorer",
  description:
    "Explore iconic extragalactic systems across the cosmic web, from our home Milky Way to Andromeda, grand-design spirals, giant ellipticals, and deep space black hole hosts.",
};

export default function GalaxiesPage() {
  const galaxies = getAllGalaxies();
  const totalCount = galaxies.length;
  const spiralCount = galaxies.filter(
    (g) =>
      g.galaxyType === "Spiral" ||
      g.galaxyType === "Barred Spiral" ||
      g.galaxyType === "Grand Design Spiral"
  ).length;
  const otherCount = totalCount - spiralCount;

  return (
    <PageContainer>
      <div className="space-y-10">
        <GalaxyHero
          totalCount={totalCount}
          spiralCount={spiralCount}
          otherCount={otherCount}
        />
        <GalaxyExplorerClient initialGalaxies={galaxies} />
      </div>
    </PageContainer>
  );
}
