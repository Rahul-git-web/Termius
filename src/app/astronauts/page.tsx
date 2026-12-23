import { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { getAllAstronauts } from "@/data/astronauts";
import { AstronautExplorerClient } from "@/components/astronauts/AstronautExplorerClient";

export const metadata: Metadata = {
  title: "Astronaut Profiles",
  description:
    "Explore the biographies, spaceflight flight logs, spacewalk records, and career milestones of humanity's legendary astronauts and cosmonauts.",
};

export default function AstronautsPage() {
  const astronauts = getAllAstronauts();

  return (
    <PageContainer>
      <AstronautExplorerClient initialAstronauts={astronauts} />
    </PageContainer>
  );
}
