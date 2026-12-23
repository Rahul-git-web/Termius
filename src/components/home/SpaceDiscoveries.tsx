import { Telescope, Compass, Radio } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

interface Discovery {
  id: string;
  field: string;
  title: string;
  overview: string;
  instrument: string;
  icon: React.ReactNode;
}

const COSMIC_DISCOVERIES: Discovery[] = [
  {
    id: "jwst-deep-fields",
    field: "Infrared Cosmology",
    title: "James Webb Deep Field Surveys",
    overview: "High-resolution infrared observations imaging primeval galaxies and stellar nurseries formed within the first 400 million years following the Big Bang.",
    instrument: "JWST NIRCam / MIRI",
    icon: <Telescope className="w-5 h-5 text-cyan-400" />,
  },
  {
    id: "exoplanet-atmospheres",
    field: "Exoplanetary Science",
    title: "Exoplanet Atmospheric Spectroscopy",
    overview: "Transmission spectroscopy analyzing starlight filtered through exoplanet atmospheres, detecting signatures of water vapor, carbon dioxide, and clouds.",
    instrument: "Space & Ground Spectrographs",
    icon: <Compass className="w-5 h-5 text-indigo-400" />,
  },
  {
    id: "gravitational-waves",
    field: "Relativistic Astrophysics",
    title: "Gravitational Wave Astronomy",
    overview: "Laser interferometers observing ripples in spacetime curvature caused by violent mergers of stellar-mass binary black holes and neutron star pairs.",
    instrument: "LIGO / Virgo / KAGRA",
    icon: <Radio className="w-5 h-5 text-purple-400" />,
  },
];

export function SpaceDiscoveries() {
  return (
    <section className="w-full space-y-8 my-8 sm:my-14">
      <SectionHeading
        badge="ASTRONOMICAL INSIGHTS"
        title="Cosmic Discoveries & Phenomena"
        description="Curated educational overviews of pivotal astrophysical observations shaping our understanding of the universe."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {COSMIC_DISCOVERIES.map((discovery) => (
          <GlassCard key={discovery.id} hoverEffect glow="indigo" className="flex flex-col justify-between p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                  {discovery.icon}
                </div>
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  {discovery.field}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-100">{discovery.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  {discovery.overview}
                </p>
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Instrumentation</span>
              <span className="text-slate-300 font-semibold">{discovery.instrument}</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
