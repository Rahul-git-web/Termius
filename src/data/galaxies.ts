import { GalaxyData } from "@/types";

/**
 * Scientifically grounded Extragalactic dataset.
 * Source references: NASA Extragalactic Database (NED), ESA Hubble & Webb archives,
 * Event Horizon Telescope (EHT) collaboration, and ESO astronomical survey records.
 * Note: Extragalactic distances and stellar counts are empirical astrophysical estimates
 * derived from standard candles (Cepheids, RR Lyrae, Type Ia supernovae) and mass-to-light ratios.
 * Observer relativity: For the Milky Way, distance from Earth is 0 (observer within the galactic disk),
 * with the Galactic Center situated ~26,000 light-years away.
 */
export const GALAXIES: GalaxyData[] = [
  {
    id: "milky-way",
    slug: "milky-way",
    name: "Milky Way",
    alternateName: "Our Home Galaxy",
    description: "A barred spiral galaxy containing our Solar System, spanning over 100,000 light-years with a central supermassive black hole, Sagittarius A*, anchoring a dynamic pinwheel of gas, dust, and hundreds of billions of stars.",
    galaxyType: "Barred Spiral",
    constellation: "Observer located inside (Sagittarius / Galactic Center direction)",
    distanceLightYears: 0,
    distanceDisplay: "0 ly (Observer within disk; ~26,000 ly to Galactic Center)",
    approximateDiameterLightYears: 105700,
    estimatedStarCount: "100–400 billion",
    notableFeatures: [
      "Sagittarius A* supermassive black hole (~4.15 million solar masses)",
      "Four major spiral arms: Perseus, Scutum-Centaurus, Sagittarius, and Norma-Outer",
      "Orion-Cygnus Local Spur hosting our Solar System",
      "Giant Fermi bubbles of gamma-ray emission extending 25,000 light-years above and below the galactic plane"
    ],
    discoveryHistory: "Observed as a luminous river of light across antiquity; resolved into discrete stars by Galileo Galilei in 1610 with his telescope; proven to be an independent island universe by Edwin Hubble in the 1920s.",
    interestingFacts: [
      "The Solar System cruises through the Milky Way at approximately 828,000 km/h (514,000 mph), taking roughly 230 million years to complete one galactic orbit (a cosmic year).",
      "The Milky Way and neighboring Andromeda Galaxy are gravitationally accelerating toward one another at ~110 km/s and will merge into a giant elliptical galaxy dubbed 'Milkdromeda' in ~4.5 billion years.",
      "The galaxy's central stellar bar measures approximately 27,000 light-years in length, funneling gas and dust toward the energetic galactic core."
    ],
    artStyle: "from-[#1e1b4b] via-[#312e81] to-[#06b6d4]",
    sourceReferences: [
      "NASA Goddard Space Flight Center - Milky Way Overview",
      "ESA Gaia Space Observatory Stellar Census Data",
      "Event Horizon Telescope Collaboration - Sagittarius A* Imaging (2022)"
    ]
  },
  {
    id: "andromeda",
    slug: "andromeda",
    name: "Andromeda",
    alternateName: "Messier 31 (M31) / NGC 224",
    description: "The largest and most massive galaxy in the Local Group, Andromeda is a colossal barred spiral system situated 2.5 million light-years from Earth, featuring a crowded halo of hundreds of globular clusters and multiple satellite galaxies.",
    galaxyType: "Barred Spiral",
    constellation: "Andromeda",
    distanceLightYears: 2537000,
    distanceDisplay: "2.54 million ly",
    approximateDiameterLightYears: 220000,
    estimatedStarCount: "~1 trillion (1,000 billion)",
    notableFeatures: [
      "Central supermassive black hole of ~140 million solar masses",
      "Double nucleus structure composed of an eccentric ring of older red stars surrounding the black hole",
      "Extensive retinue of satellite dwarf galaxies including M32 and M110",
      "Vast stellar halo spanning nearly halfway to the Milky Way"
    ],
    discoveryHistory: "First documented in 964 CE by Persian astronomer Abd al-Rahman al-Sufi in his 'Book of Fixed Stars' as a 'small cloud'; confirmed as an external extragalactic galaxy by Edwin Hubble in 1923 using Cepheid variable stars in M31.",
    interestingFacts: [
      "Andromeda is the most distant celestial object visible to the naked human eye under pristine, unpolluted night skies.",
      "Andromeda hosts an estimated 460 globular clusters, including Mayall II (G1), the most luminous globular cluster recognized in the entire Local Group.",
      "Spectroscopic surveys indicate Andromeda experienced a major galactic merger roughly 2 to 3 billion years ago, which shaped its outer warped stellar disk."
    ],
    artStyle: "from-[#0f172a] via-[#1e3a8a] to-[#38bdf8]",
    sourceReferences: [
      "NASA Extragalactic Database (NED) - Messier 31",
      "ESA Hubble Space Telescope Andromeda Survey (PHAT Survey)",
      "Spitzer Space Telescope Infrared Observations"
    ]
  },
  {
    id: "triangulum",
    slug: "triangulum",
    name: "Triangulum",
    alternateName: "Messier 33 (M33) / NGC 598",
    description: "The third-largest galaxy in our Local Group, Triangulum is a spiral galaxy characterized by unbarred open spiral arms and vigorous starburst nurseries, including NGC 604—one of the largest known ionized hydrogen clouds in the local cosmos.",
    galaxyType: "Spiral",
    constellation: "Triangulum",
    distanceLightYears: 2730000,
    distanceDisplay: "2.73 million ly",
    approximateDiameterLightYears: 60000,
    estimatedStarCount: "~40 billion",
    notableFeatures: [
      "Home to giant H II star-forming emission nebula NGC 604 spanning 1,500 light-years",
      "Unbarred spiral morphology with loosely wound flocculent arms",
      "Lacks a prominent central supermassive black hole (upper mass limit under 1,500 solar masses)",
      "Gravitationally bound satellite or companion to the larger Andromeda Galaxy"
    ],
    discoveryHistory: "Probably observed before 1654 by Italian astronomer Giovanni Battista Hodierna; independently rediscovered and cataloged by Charles Messier in August 1764; resolved as a spiral nebular system by William Parsons in 1850.",
    interestingFacts: [
      "Giant stellar nursery NGC 604 contains over 200 newborn OB-type supergiant stars, illuminating gas clouds with more than 4 million times the luminosity of the Orion Nebula.",
      "Triangulum is producing new stars at a rate roughly 10 times higher per unit gas mass than neighboring Andromeda.",
      "It may be approaching Andromeda on a wide parabolic orbit that could culminate in a secondary merger event."
    ],
    artStyle: "from-[#111827] via-[#065f46] to-[#34d399]",
    sourceReferences: [
      "NASA / STScI Hubble Space Telescope Triangulum Survey",
      "Chandra X-ray Observatory High-Energy Surveys of M33",
      "NASA Extragalactic Database (NED)"
    ]
  },
  {
    id: "whirlpool",
    slug: "whirlpool",
    name: "Whirlpool Galaxy",
    alternateName: "Messier 51a (M51) / NGC 5194",
    description: "The quintessential 'Grand Design' spiral galaxy, famous for its sweeping, symmetrical spiral arms illuminated by newborn star clusters and its ongoing gravitational dance with dwarf companion galaxy NGC 5195.",
    galaxyType: "Grand Design Spiral",
    constellation: "Canes Venatici",
    distanceLightYears: 23000000,
    distanceDisplay: "23.0 million ly",
    approximateDiameterLightYears: 76000,
    estimatedStarCount: "~100 billion",
    notableFeatures: [
      "Prominent classical two-arm grand design spiral geometry viewed almost directly face-on from Earth",
      "Tidal gravitational bridge connecting with companion galaxy NGC 5195",
      "Active galactic nucleus (Seyfert type 2) energized by an accretive central black hole",
      "Abundant H II starburst regions along the dust lanes"
    ],
    discoveryHistory: "Discovered by Charles Messier on October 13, 1773; companion NGC 5195 discovered in 1781 by Pierre Méchain; in 1845, Lord Rosse using his 72-inch telescope made the historic discovery that M51 was the first nebula found to possess a spiral structure.",
    interestingFacts: [
      "The gravitational tug of dwarf galaxy NGC 5195 compressed interstellar hydrogen inside M51, initiating rapid waves of star creation that light up its arms like cosmic fireworks.",
      "Three distinct supernovae have been observed within the Whirlpool Galaxy in modern times: SN 1994I, SN 2005cs, and SN 2011dh.",
      "Because M51 is oriented almost completely face-on relative to Earth, it provides astronomers with the premier cosmic laboratory for studying spiral density wave dynamics."
    ],
    artStyle: "from-[#1e1b4b] via-[#4338ca] to-[#818cf8]",
    sourceReferences: [
      "Hubble Heritage Project (NASA/ESA) - M51 Special Release",
      "James Webb Space Telescope (JWST) NIRCam / MIRI Imaging (2023)",
      "NASA Extragalactic Database (NED)"
    ]
  },
  {
    id: "sombrero",
    slug: "sombrero",
    name: "Sombrero Galaxy",
    alternateName: "Messier 104 (M104) / NGC 4594",
    description: "An unbarred spiral/lenticular galaxy viewed almost perfectly edge-on, iconic for its brilliant white central bulge and dark, sharply defined equatorial lane of interstellar dust resembling a wide-brimmed Mexican hat.",
    galaxyType: "Lenticular",
    constellation: "Virgo (bordering Corvus)",
    distanceLightYears: 29300000,
    distanceDisplay: "29.3 million ly",
    approximateDiameterLightYears: 50000,
    estimatedStarCount: "100–800 billion",
    notableFeatures: [
      "Symmetrical opaque dust lane absorbing light along the galactic equator",
      "Enormous central stellar bulge housing a 1-billion solar mass supermassive black hole",
      "Extraordinarily prolific globular cluster system of 1,200 to 2,000 clusters",
      "Spitzer infrared observations indicate an elliptical halo hosting an embedded flat dust disk"
    ],
    discoveryHistory: "Discovered on May 11, 1781, by French astronomer Pierre Méchain; confirmed by Charles Messier; in 1912, Vesto Slipher measured its radial velocity at 1,000 km/s—providing the initial observational hint that spiral nebulae were external galaxies.",
    interestingFacts: [
      "The supermassive black hole at the core of Sombrero Galaxy is approximately 250 times more massive than Sagittarius A* in the Milky Way.",
      "Sombrero possesses nearly ten times more globular clusters than our own Milky Way, suggesting a history of massive cosmic mergers.",
      "Its true morphological identity bridges spiral and elliptical: it exhibits the massive spheroidal halo of an elliptical galaxy while enclosing the sharp disk of a spiral."
    ],
    artStyle: "from-[#1c1917] via-[#78350f] to-[#f59e0b]",
    sourceReferences: [
      "NASA Hubble Space Telescope - M104 Anniversary Mosaic",
      "NASA Spitzer Space Telescope Infrared Heritage Data",
      "Chandra X-ray Center - High Energy Observations of M104"
    ]
  },
  {
    id: "pinwheel",
    slug: "pinwheel",
    name: "Pinwheel Galaxy",
    alternateName: "Messier 101 (M101) / NGC 5457",
    description: "A gigantic face-on grand-design spiral galaxy spanning 170,000 light-years across Ursa Major, featuring asymmetric spiral arms loaded with intense star-forming emission nebulae and young, luminous star clusters.",
    galaxyType: "Grand Design Spiral",
    constellation: "Ursa Major",
    distanceLightYears: 20900000,
    distanceDisplay: "20.9 million ly",
    approximateDiameterLightYears: 170000,
    estimatedStarCount: "~1 trillion",
    notableFeatures: [
      "Colossal diameter 70% larger than the Milky Way galaxy",
      "Strongly asymmetrical spiral arms caused by gravitational interactions with nearby companion galaxies",
      "Over 3,000 cataloged H II star-forming regions, some thousands of times larger than typical nebulae",
      "High concentration of massive newborn OB stellar associations"
    ],
    discoveryHistory: "Discovered by Pierre Méchain on March 27, 1781; verified and cataloged by Charles Messier; documented as one of the first spiral nebulae sketched by Lord Rosse in the 1850s.",
    interestingFacts: [
      "In May 2023, amateur astronomer Koichi Itagaki discovered supernova SN 2023ixf (Type II) in the Pinwheel Galaxy, becoming one of the closest and most studied supernovae of the 21st century.",
      "The gravitational tides from companion galaxies have warped M101's outer disk, creating elongated arm structures on one side.",
      "Several of M101's giant H II regions (such as NGC 5461 and NGC 5462) are large enough to possess their own separate NGC catalog entries."
    ],
    artStyle: "from-[#022c22] via-[#047857] to-[#10b981]",
    sourceReferences: [
      "NASA / ESA Hubble Space Telescope M101 Ultra-Deep Survey",
      "Chandra X-ray Observatory - X-ray Point Sources in M101",
      "NASA Extragalactic Database (NED)"
    ]
  },
  {
    id: "messier-87",
    slug: "messier-87",
    name: "Messier 87",
    alternateName: "Virgo A / NGC 4486",
    description: "A supergiant elliptical galaxy dominating the center of the Virgo Galaxy Cluster, world-renowned for its central supermassive black hole—the first ever directly imaged by humanity—and a high-energy relativistic jet blasting 5,000 light-years into deep space.",
    galaxyType: "Elliptical",
    constellation: "Virgo",
    distanceLightYears: 53500000,
    distanceDisplay: "53.5 million ly",
    approximateDiameterLightYears: 240000,
    estimatedStarCount: "~1 trillion (predominantly older population)",
    notableFeatures: [
      "M87* central supermassive black hole with a mass of 6.5 billion solar masses",
      "First black hole shadow directly imaged by the Event Horizon Telescope (EHT) in 2019",
      "Relativistic synchrotron jet erupting 5,000 light-years at apparent superluminal speeds",
      "Colossal swarm of over 12,000 to 15,000 globular clusters"
    ],
    discoveryHistory: "Discovered on March 18, 1781, by Charles Messier; in 1918, Heber Curtis at Lick Observatory discovered the curious linear ray of light protruding from its nucleus—the first relativistic jet observed in astrophysical history.",
    interestingFacts: [
      "The Event Horizon Telescope's 2019 image of M87* provided the first direct empirical observation of a black hole's shadow and photon accretion disk.",
      "M87 contains roughly 100 times more globular clusters than the Milky Way.",
      "The relativistic jet travels at apparent speeds 4 to 6 times greater than light due to geometric relativistic beaming directed close to Earth's line of sight."
    ],
    artStyle: "from-[#450a0a] via-[#b91c1c] to-[#f97316]",
    sourceReferences: [
      "Event Horizon Telescope Collaboration - First M87 Event Horizon Results (2019)",
      "NASA Hubble & Chandra X-ray Multiwavelength Imaging of M87 Jet",
      "ESO European Southern Observatory Deep Field Archives"
    ]
  },
  {
    id: "large-magellanic-cloud",
    slug: "large-magellanic-cloud",
    name: "Large Magellanic Cloud",
    alternateName: "LMC / ESO 56-19",
    description: "A disrupted barred spiral dwarf galaxy gravitationally bound to the Milky Way, visible as a bright luminous cloud in Southern Hemisphere night skies and home to the monstrous Tarantula Nebula starburst nursery.",
    galaxyType: "Irregular",
    constellation: "Dorado / Mensa",
    distanceLightYears: 163000,
    distanceDisplay: "163,000 ly (Milky Way Satellite)",
    approximateDiameterLightYears: 14000,
    estimatedStarCount: "~10–20 billion",
    notableFeatures: [
      "Disrupted off-center stellar bar and single warped spiral arm",
      "Tarantula Nebula (30 Doradus)—the most luminous starburst complex in the Local Group",
      "Site of historical core-collapse Supernova SN 1987A",
      "Tidal Magellanic Stream gas bridge connecting to the Small Magellanic Cloud and Milky Way"
    ],
    discoveryHistory: "Known to indigenous Australian and South American civilizations since prehistoric antiquity; recorded by Persian astronomer Abd al-Rahman al-Sufi in 964 CE; documented in European logs by Ferdinand Magellan during his 1519 voyage.",
    interestingFacts: [
      "The Tarantula Nebula in the LMC is so bright that if it were situated at the distance of the Orion Nebula (1,300 ly), it would cast visible shadows on Earth at night.",
      "Supernova 1987A occurred in the LMC, providing modern astronomers with the closest supernova explosion observed in over 380 years.",
      "Precision proper-motion measurements by the Hubble Space Telescope suggest the LMC may be making its very first close pass around the Milky Way rather than following a stable closed orbit."
    ],
    artStyle: "from-[#311042] via-[#701a75] to-[#f472b6]",
    sourceReferences: [
      "NASA Goddard Space Flight Center - Magellanic Clouds Survey",
      "ESA Gaia Data Release 3 - Kinematics of the LMC",
      "Hubble Space Telescope 30 Doradus / Tarantula Nebula Mosaic"
    ]
  }
];

export function getAllGalaxies(): GalaxyData[] {
  return GALAXIES;
}

export function getGalaxyBySlug(slug: string): GalaxyData | undefined {
  return GALAXIES.find((g) => g.slug.toLowerCase() === slug.toLowerCase() || g.id.toLowerCase() === slug.toLowerCase());
}
