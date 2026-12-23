/**
 * Core type definitions for Space Explorer
 */

export type PlanetType = "Terrestrial" | "Gas Giant" | "Ice Giant";

export interface PlanetData {
  id: string;
  slug: string;
  name: string;
  description: string;
  type: PlanetType;
  diameterKm: number;
  distanceFromSunKm: number;
  averageTemperatureC: number;
  rotationPeriodHours: number;
  orbitalPeriodDays: number;
  moonCount: number;
  gravityMs2: number;
  atmosphere: string[];
  discovery: string;
  interestingFacts: string[];
  imagePath?: string;
  artStyle: string;
  ring?: boolean;
}

export interface Planet {
  id: string;
  name: string;
  description: string;
  distanceFromSun: string;
  mass: string;
  moonsCount: number;
  imageUrl?: string;
}

export type GalaxyType =
  | "Spiral"
  | "Barred Spiral"
  | "Grand Design Spiral"
  | "Elliptical"
  | "Lenticular"
  | "Irregular";

export interface GalaxyData {
  id: string;
  slug: string;
  name: string;
  alternateName?: string;
  description: string;
  galaxyType: GalaxyType;
  constellation: string;
  distanceLightYears: number | null; // null indicates observer is within the galaxy (Milky Way)
  distanceDisplay: string;
  approximateDiameterLightYears: number;
  estimatedStarCount: string;
  notableFeatures: string[];
  discoveryHistory: string;
  interestingFacts: string[];
  imagePath?: string;
  artStyle: string;
  sourceReferences: string[];
}

export interface Galaxy {
  id: string;
  name: string;
  type: string;
  distanceFromEarth: string;
  diameter: string;
  starsCount: string;
  imageUrl?: string;
}

export type MissionStatus = "Active" | "Completed" | "Planned" | "Failed";

export interface MissionMilestone {
  date: string;
  title: string;
  description: string;
}

export interface MissionData {
  id: string;
  slug: string;
  name: string;
  alternateName?: string;
  agency: string;
  agencyCategory: "NASA" | "ESA" | "ISRO" | "International" | "Commercial";
  missionType: string;
  status: MissionStatus;
  launchDate: string;
  endDate: string | null;
  destination: string;
  description: string;
  objectives: string[];
  achievements: string[];
  spacecraft: string;
  launchVehicle: string;
  launchSite: string;
  orbitOrTrajectory: string;
  crew?: string[];
  keyMilestones: MissionMilestone[];
  scientificPayload: string[];
  interestingFacts: string[];
  imagePath?: string;
  artStyle: string;
  sourceReferences: string[];
}

export interface Mission {
  id: string;
  name: string;
  agency: string;
  destination: string;
  launchDate: string;
  status: "Planned" | "Active" | "Completed" | "Failed";
  imageUrl?: string;
}

export interface AstronautMissionParticipation {
  name: string;
  role: string;
  year: number;
  missionSlug?: string; // Links to /missions/[missionSlug] if present in missions dataset
  description: string;
  craftOrStation?: string;
}

export interface AstronautData {
  id: string;
  slug: string;
  name: string;
  alternateName?: string;
  nationality: string;
  agency: string;
  agencyCategory: "NASA" | "Soviet / Roscosmos" | "ISRO" | "CSA" | "Commercial" | "International";
  status: "Active" | "Historical" | "Deceased";
  title: "Astronaut" | "Cosmonaut";
  birthDate: string;
  deathDate: string | null;
  biography: string;
  careerSummary: string;
  role: string;
  selectionYear?: number;
  missions: AstronautMissionParticipation[];
  spaceflightCount: number;
  totalTimeInSpace: string;
  spacewalkCount?: number;
  totalSpacewalkTime?: string;
  achievements: string[];
  interestingFacts: string[];
  portraitPath: string;
  sourceReferences: string[];
  artStyle: string;
}

export interface Astronaut {
  id: string;
  name: string;
  nationality: string;
  agency: string;
  flightHours: number;
  missionsCount: number;
  imageUrl?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "USER" | "ADMIN";
}
