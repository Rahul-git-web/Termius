import { PlanetData } from "@/types";

/**
 * Scientifically grounded Solar System planetary dataset.
 * Source reference: NASA Planetary Fact Sheet (NASA Goddard Space Flight Center).
 * Note: Moon counts reflect confirmed counts recognized by the IAU / NASA and are time-sensitive.
 * Rotation conventions: Negative rotation period denotes retrograde rotation (clockwise viewed from north).
 * Temperatures reflect mean surface or 1-bar atmospheric reference levels.
 */
export const PLANETS: PlanetData[] = [
  {
    id: "mercury",
    slug: "mercury",
    name: "Mercury",
    description: "The smallest planet in our solar system and closest to the Sun. Mercury is a cratered, rocky terrestrial world with an extreme temperature disparity between scorched day and frozen night.",
    type: "Terrestrial",
    diameterKm: 4879,
    distanceFromSunKm: 57900000, // 0.39 AU
    averageTemperatureC: 167, // Day: ~430°C, Night: -180°C
    rotationPeriodHours: 1407.6, // 58.6 Earth days
    orbitalPeriodDays: 87.97,
    moonCount: 0,
    gravityMs2: 3.7,
    atmosphere: [
      "Trace Exosphere (not a true breathable atmosphere)",
      "Oxygen (42%)",
      "Sodium (29%)",
      "Hydrogen (22%)",
      "Helium (6%)",
      "Potassium (0.5%)"
    ],
    discovery: "Observed since antiquity; documented in 14th century BCE Babylonian astronomical tablets.",
    interestingFacts: [
      "Mercury has the greatest temperature swings of any solar system planet, ranging from 430°C on the sunlit side to -180°C on the night side.",
      "Despite its scorched surface, NASA's MESSENGER spacecraft discovered deep water ice reservoirs shielded within permanently shadowed polar craters.",
      "A single solar day on Mercury (noon-to-noon) takes roughly 176 Earth days—longer than its 88-day year around the Sun."
    ],
    artStyle: "from-[#292524] via-[#57534e] to-[#a8a29e]",
  },
  {
    id: "venus",
    slug: "venus",
    name: "Venus",
    description: "Often described as Earth's twin in size and bulk composition, Venus is shrouded beneath impenetrable sulfuric acid clouds and suffers a runaway greenhouse effect making it the hottest planet in the Solar System.",
    type: "Terrestrial",
    diameterKm: 12104,
    distanceFromSunKm: 108200000, // 0.72 AU
    averageTemperatureC: 464, // Constant across globe
    rotationPeriodHours: -5832.5, // 243 Earth days retrograde
    orbitalPeriodDays: 224.7,
    moonCount: 0,
    gravityMs2: 8.87,
    atmosphere: [
      "Carbon Dioxide (96.5%)",
      "Molecular Nitrogen (3.5%)",
      "Sulfur Dioxide & Sulfuric Acid Clouds",
      "Argon & Water Vapor Traces"
    ],
    discovery: "Known since prehistoric antiquity; brightest celestial object in Earth's night sky after the Moon.",
    interestingFacts: [
      "Venus rotates backwards (retrograde) compared to the majority of solar planets, meaning the Sun would rise in the west and set in the east.",
      "The atmospheric pressure at Venus's scorched surface is 92 bars (over 90 times Earth's sea-level pressure), equivalent to the crushing weight 900 meters deep in Earth's oceans.",
      "Venus is hotter than Mercury despite orbiting nearly twice as far from the Sun, due to its dense insulating carbon dioxide atmosphere."
    ],
    artStyle: "from-[#78350f] via-[#d97706] to-[#fde047]",
  },
  {
    id: "earth",
    slug: "earth",
    name: "Earth",
    description: "The third planet from the Sun and our home world. Earth is the only known celestial body in the universe verified to harbor an active biosphere, stable surface oceans of liquid water, and a dynamic plate tectonic system.",
    type: "Terrestrial",
    diameterKm: 12742,
    distanceFromSunKm: 149600000, // 1.00 AU
    averageTemperatureC: 15,
    rotationPeriodHours: 23.93, // 24-hour solar day
    orbitalPeriodDays: 365.25,
    moonCount: 1, // The Moon (Luna)
    gravityMs2: 9.81,
    atmosphere: [
      "Molecular Nitrogen (78.08%)",
      "Oxygen (20.95%)",
      "Argon (0.93%)",
      "Carbon Dioxide (0.04%)",
      "Variable Water Vapor (0.1–4%)"
    ],
    discovery: "Origin and cradle of human civilization.",
    interestingFacts: [
      "Earth is the only planet known to sustain stable liquid water across more than 70% of its surface area.",
      "A vigorous convective liquid iron outer core generates a strong magnetosphere that deflects solar wind particles and cosmic rays.",
      "The Moon stabilizes Earth's axial tilt (obliquity at 23.4°), producing regular seasonal cycles over millions of years."
    ],
    artStyle: "from-[#0d2847] via-[#104e7a] to-[#22c55e]",
  },
  {
    id: "mars",
    slug: "mars",
    name: "Mars",
    description: "The Red Planet, characterized by extensive desert plains coated with iron oxide dust, deep canyon chasms, dormant volcanic mountains, and polar ice caps composed of water and frozen carbon dioxide.",
    type: "Terrestrial",
    diameterKm: 6779,
    distanceFromSunKm: 227900000, // 1.52 AU
    averageTemperatureC: -65, // Ranges from -125°C to +20°C
    rotationPeriodHours: 24.62, // 1 Sol = 24h 37m
    orbitalPeriodDays: 687.0,
    moonCount: 2, // Phobos & Deimos (captured asteroids)
    gravityMs2: 3.72,
    atmosphere: [
      "Carbon Dioxide (95.3%)",
      "Molecular Nitrogen (2.6%)",
      "Argon (1.9%)",
      "Oxygen (0.13%)",
      "Water Vapor Traces"
    ],
    discovery: "Documented since antiquity across Egyptian, Babylonian, and Indian astronomical registries.",
    interestingFacts: [
      "Mars is home to Olympus Mons, a shield volcano rising 21.9 km above the datum—nearly three times the height of Mount Everest.",
      "Valles Marineris is a colossal tectonic rift valley spanning over 4,000 km in length, 200 km in width, and up to 7 km in depth.",
      "Numerous orbiters and rovers have confirmed ancient sedimentary lakebeds, dried river channels, and subterranean permafrost deposits."
    ],
    artStyle: "from-[#3e140d] via-[#9a3412] to-[#ea580c]",
  },
  {
    id: "jupiter",
    slug: "jupiter",
    name: "Jupiter",
    description: "The undisputed monarch of the solar system, Jupiter is a massive gas giant with more than twice the combined mass of all other planets combined. It features alternating atmospheric cloud belts and long-lived vortex storms.",
    type: "Gas Giant",
    diameterKm: 139820,
    distanceFromSunKm: 778500000, // 5.20 AU
    averageTemperatureC: -110, // at 1-bar level
    rotationPeriodHours: 9.93, // Rapid 10-hour day
    orbitalPeriodDays: 4332.6, // 11.86 Earth years
    moonCount: 95, // Officially confirmed by IAU / NASA (time-sensitive)
    gravityMs2: 24.79,
    atmosphere: [
      "Molecular Hydrogen (89.8%)",
      "Helium (10.2%)",
      "Methane (0.3%)",
      "Ammonia (0.02%)",
      "Hydrogen Deuteride & Water Traces"
    ],
    discovery: "Known since antiquity; four largest moons discovered by Galileo Galilei in 1610.",
    interestingFacts: [
      "The Great Red Spot is an enormous anticyclonic vortex storm larger than planet Earth that has been continuously observed for over 350 years.",
      "Jupiter boasts an immensely powerful magnetic field—nearly 20,000 times stronger than Earth's—trapping intense radiation belts.",
      "Its moon Europa conceals a global saltwater ocean beneath its icy crust that may contain more liquid water than all of Earth's oceans combined."
    ],
    artStyle: "from-[#291708] via-[#78350f] to-[#d97706]",
  },
  {
    id: "saturn",
    slug: "saturn",
    name: "Saturn",
    description: "A spectacular ringed gas giant consisting predominantly of hydrogen and helium. While lower in density than water, its vast expanse is encircled by billions of individual ice and rock ring particles.",
    type: "Gas Giant",
    diameterKm: 116460,
    distanceFromSunKm: 1434000000, // 9.58 AU
    averageTemperatureC: -140, // at 1-bar level
    rotationPeriodHours: 10.7,
    orbitalPeriodDays: 10759.2, // 29.45 Earth years
    moonCount: 146, // Officially confirmed by IAU / NASA (time-sensitive)
    gravityMs2: 10.44,
    atmosphere: [
      "Molecular Hydrogen (96.3%)",
      "Helium (3.25%)",
      "Methane (0.45%)",
      "Ammonia (0.01%)",
      "Hydrogen Deuteride Traces"
    ],
    discovery: "Observed since prehistoric antiquity; rings resolved by Christiaan Huygens in 1655.",
    interestingFacts: [
      "Saturn is the only solar planet less dense than water (mean density 0.687 g/cm³); a sufficiently vast cosmic bathtub would float Saturn.",
      "Its primary ring system spans roughly 282,000 kilometers in diameter, yet is remarkably razor-thin, averaging around only 10 to 30 meters thick.",
      "Saturn's largest moon Titan possesses a dense, hazy nitrogen atmosphere and liquid hydrocarbon lakes of liquid methane and ethane."
    ],
    artStyle: "from-[#241a0b] via-[#854d0e] to-[#facc15]",
    ring: true,
  },
  {
    id: "uranus",
    slug: "uranus",
    name: "Uranus",
    description: "An ice giant composed of water, methane, and ammonia ices above a rocky core. Uranus rotates on its side with an extreme 98-degree axial tilt, resulting in extreme seasonal shifts lasting 21 Earth years per hemisphere.",
    type: "Ice Giant",
    diameterKm: 50724,
    distanceFromSunKm: 2871000000, // 19.2 AU
    averageTemperatureC: -195, // Lowest recorded down to -224°C
    rotationPeriodHours: -17.24, // Retrograde rotation
    orbitalPeriodDays: 30685.4, // 84.01 Earth years
    moonCount: 28, // Officially confirmed by IAU / NASA (time-sensitive)
    gravityMs2: 8.69,
    atmosphere: [
      "Molecular Hydrogen (82.5%)",
      "Helium (15.2%)",
      "Methane (2.3%)",
      "Hydrogen Deuteride Traces"
    ],
    discovery: "Discovered by Sir William Herschel on March 13, 1781 (the first planet found using a telescope).",
    interestingFacts: [
      "Uranus rotates on an axial tilt of 97.8°, essentially rolling along its orbital plane like a bowling ball, causing bizarre 42-year periods of continuous day or night at the poles.",
      "Its pale cyan-aquamarine appearance results from methane gas in the upper atmosphere absorbing the red wavelengths of solar light.",
      "Uranus has 13 faint, narrow planetary rings composed of dark, radiation-processed organic and carbonaceous grains."
    ],
    artStyle: "from-[#082f49] via-[#0284c7] to-[#38bdf8]",
    ring: true,
  },
  {
    id: "neptune",
    slug: "neptune",
    name: "Neptune",
    description: "The most distant major planet in the solar system, Neptune is a deep azure ice giant subjected to ferocious supersonic winds exceeding 2,100 km/h and rapid dynamic weather patterns.",
    type: "Ice Giant",
    diameterKm: 49244,
    distanceFromSunKm: 4495000000, // 30.07 AU
    averageTemperatureC: -200, // at 1-bar level
    rotationPeriodHours: 16.11,
    orbitalPeriodDays: 60189.0, // 164.8 Earth years
    moonCount: 16, // Officially confirmed by IAU / NASA (time-sensitive)
    gravityMs2: 11.15,
    atmosphere: [
      "Molecular Hydrogen (80.0%)",
      "Helium (19.0%)",
      "Methane (1.5%)",
      "Hydrogen Deuteride & Ethane Traces"
    ],
    discovery: "Predicted mathematically by Urbain Le Verrier; visually confirmed by Johann Gottfried Galle on September 23, 1846.",
    interestingFacts: [
      "Neptune was the first planet discovered through mathematical prediction rather than empirical observation after deviations in Uranus's orbit were detected.",
      "Neptune's winds are the fastest in the solar system, reaching speeds up to 2,160 km/h (1,340 mph)—more than 1.5 times the speed of sound.",
      "Its largest moon Triton orbits retrograde and exhibits active nitrogen ice geysers; it is thought to be a captured dwarf planet from the Kuiper Belt."
    ],
    artStyle: "from-[#0f172a] via-[#1e3a8a] to-[#2563eb]",
  },
];

export function getAllPlanets(): PlanetData[] {
  return PLANETS;
}

export function getPlanetBySlug(slug: string): PlanetData | undefined {
  const normalized = slug.trim().toLowerCase();
  return PLANETS.find((p) => p.slug === normalized || p.id === normalized);
}
