import { Metadata } from "next";
import { getAllMissions } from "@/data/missions";
import { PageContainer } from "@/components/layout/PageContainer";
import { MissionHero } from "@/components/missions/MissionHero";
import { MissionExplorerClient } from "@/components/missions/MissionExplorerClient";

export const metadata: Metadata = {
  title: "Space Missions",
  description:
    "Explore iconic human expeditions, interstellar probes, Martian rovers, and next-generation space telescopes spanning NASA, ESA, ISRO, and international partnerships.",
};

export default function MissionsPage() {
  const missions = getAllMissions();
  const totalCount = missions.length;
  const activeCount = missions.filter((m) => m.status === "Active").length;
  const completedCount = missions.filter((m) => m.status === "Completed").length;
  const plannedCount = missions.filter((m) => m.status === "Planned").length;

  return (
    <PageContainer>
      <div className="space-y-10">
        <MissionHero
          totalCount={totalCount}
          activeCount={activeCount}
          completedCount={completedCount}
          plannedCount={plannedCount}
        />
        <MissionExplorerClient initialMissions={missions} />
      </div>
    </PageContainer>
  );
}
