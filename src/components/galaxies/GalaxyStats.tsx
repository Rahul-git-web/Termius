import { GalaxyData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  Compass,
  Maximize2,
  Sparkles,
  Layers,
  Radio,
  Eye,
  Globe2,
  Anchor,
} from "lucide-react";

interface GalaxyStatsProps {
  galaxy: GalaxyData;
}

export function GalaxyStats({ galaxy }: GalaxyStatsProps) {
  const mwRatio = (galaxy.approximateDiameterLightYears / 105700).toFixed(2);

  // Cluster affiliation lookup
  const getClusterAffiliation = (slug: string) => {
    switch (slug) {
      case "milky-way":
      case "andromeda":
      case "triangulum":
      case "large-magellanic-cloud":
        return "Local Group (Virgo Supercluster)";
      case "messier-87":
        return "Virgo Galaxy Cluster (Core)";
      case "whirlpool":
        return "M51 Group (Canes Venatici II Cloud)";
      case "pinwheel":
        return "M101 Group (Ursa Major Cluster)";
      case "sombrero":
        return "Virgo II Cloud (M104 Group)";
      default:
        return "Virgo Supercluster Complex";
    }
  };

  // Standard candle method lookup
  const getDistanceMethod = (slug: string) => {
    switch (slug) {
      case "milky-way":
        return "Gaia Astrometric Parallax & Stellar Kinematics";
      case "andromeda":
      case "triangulum":
        return "Cepheid Variable Stars & TRGB Photometry";
      case "whirlpool":
      case "pinwheel":
        return "Type Ia Supernovae & Tully-Fisher Relation";
      case "messier-87":
        return "Surface Brightness Fluctuations (SBF) & Globular Cluster Luminosity";
      case "sombrero":
        return "Planetary Nebula Luminosity Function (PNLF)";
      case "large-magellanic-cloud":
        return "Eclipsing Binaries & Classical Cepheids";
      default:
        return "Standard Candle Spectroscopy";
    }
  };

  // Central nucleus details
  const getNucleus = (slug: string) => {
    switch (slug) {
      case "milky-way":
        return "Sagittarius A* (~4.15M M☉)";
      case "andromeda":
        return "M31* SMBH (~140M–230M M☉)";
      case "triangulum":
        return "Quiescent core (<1,500 M☉ limit)";
      case "whirlpool":
        return "Seyfert 2 AGN (~1M M☉ SMBH)";
      case "sombrero":
        return "Supermassive Black Hole (~1B M☉)";
      case "pinwheel":
        return "Intermediate SMBH (~20M–30M M☉)";
      case "messier-87":
        return "M87* SMBH (~6.5B M☉ EHT imaged)";
      case "large-magellanic-cloud":
        return "Off-center stellar bar (no primary SMBH)";
      default:
        return "Central Gravitational Well";
    }
  };

  const stats = [
    {
      label: "Distance from Earth",
      value: galaxy.distanceDisplay,
      sub: galaxy.distanceLightYears === 0 ? "Observer situated in Orion Arm" : `${galaxy.distanceLightYears?.toLocaleString()} light-years`,
      icon: <Compass className="w-4 h-4 text-cyan-400" />,
      glow: "cyan" as const,
    },
    {
      label: "Approximate Diameter",
      value: `${galaxy.approximateDiameterLightYears.toLocaleString()} ly`,
      sub: `${mwRatio}x Milky Way optical span`,
      icon: <Maximize2 className="w-4 h-4 text-indigo-400" />,
      glow: "indigo" as const,
    },
    {
      label: "Estimated Star Count",
      value: galaxy.estimatedStarCount,
      sub: "Empirical mass-to-light population estimate",
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      glow: "purple" as const,
    },
    {
      label: "Morphological Class",
      value: galaxy.galaxyType,
      sub: "Hubble-de Vaucouleurs sequence",
      icon: <Layers className="w-4 h-4 text-purple-400" />,
      glow: "purple" as const,
    },
    {
      label: "Host Constellation",
      value: galaxy.constellation.split(" ")[0],
      sub: galaxy.constellation,
      icon: <Eye className="w-4 h-4 text-teal-400" />,
      glow: "cyan" as const,
    },
    {
      label: "Central Core / Black Hole",
      value: getNucleus(galaxy.slug),
      sub: "Primary gravitational anchor",
      icon: <Anchor className="w-4 h-4 text-rose-400" />,
      glow: "indigo" as const,
    },
    {
      label: "Cluster Affiliation",
      value: getClusterAffiliation(galaxy.slug),
      sub: "Cosmic web gravitational structure",
      icon: <Globe2 className="w-4 h-4 text-sky-400" />,
      glow: "indigo" as const,
    },
    {
      label: "Measurement Standard",
      value: getDistanceMethod(galaxy.slug),
      sub: "Cosmic distance ladder benchmark",
      icon: <Radio className="w-4 h-4 text-indigo-300" />,
      glow: "cyan" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <GlassCard
          key={idx}
          glow={stat.glow}
          hoverEffect
          className="p-5 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                Extragalactic Telemetry
              </span>
              <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10">
                {stat.icon}
              </div>
            </div>

            <div className="text-lg sm:text-xl font-bold font-mono text-slate-100 leading-snug">
              {stat.value}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-white/[0.06]">
            <div className="text-xs font-semibold text-slate-300">
              {stat.label}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 font-mono line-clamp-1" title={stat.sub}>
              {stat.sub}
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
