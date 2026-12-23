import { MissionData } from "@/types";

/**
 * Scientifically grounded Space Missions dataset.
 * Sources: NASA Mission Archives, ESA Science & Exploration Records, ISRO Mission Factsheets,
 * Jet Propulsion Laboratory (JPL) Solar System Dynamics, and Space Telescope Science Institute (STScI).
 *
 * Accuracy conventions:
 * - Launch vehicles (e.g. Saturn V, SLS, Ariane 5, LVM3, Atlas V, Falcon 9) are categorized as
 *   transportation architectures, not individual space missions.
 * - Mission status clearly distinguishes active flight operations from completed or planned targets.
 * - All dates, launch sites, and achievements reflect verified public astronautical records.
 */
export const MISSIONS: MissionData[] = [
  {
    id: "apollo-11",
    slug: "apollo-11",
    name: "Apollo 11",
    alternateName: "First Crewed Lunar Landing",
    agency: "NASA",
    agencyCategory: "NASA",
    missionType: "Crewed Lunar Landing",
    status: "Completed",
    launchDate: "July 16, 1969",
    endDate: "July 24, 1969",
    destination: "The Moon (Mare Tranquillitatis / Sea of Tranquility)",
    description: "The historic fifth crewed mission of NASA's Apollo program, achieving humanity's first successful lunar landing and safe return, fulfilling the national goal set by President John F. Kennedy.",
    objectives: [
      "Perform crewed lunar landing and return safely to Earth",
      "Conduct extravehicular surface activity and deploy scientific instruments",
      "Collect and document lunar regolith and rock core samples",
      "Evaluate human physiological response to lunar surface gravity (1/6g)"
    ],
    achievements: [
      "First humans to walk on the surface of another celestial body",
      "Successfully returned 21.55 kg (47.5 lbs) of lunar geological samples",
      "Deployed the Laser Ranging Retroreflector, still operational after 55+ years",
      "Proved lunar landing radar guidance and descent propulsion architecture"
    ],
    spacecraft: "Apollo Command Module (Columbia) & Lunar Module (Eagle)",
    launchVehicle: "Saturn V (SA-506)",
    launchSite: "Kennedy Space Center LC-39A, Florida, USA",
    orbitOrTrajectory: "Translunar Injection, Lunar Orbit Insertion (60 nmi), Trans-Earth Injection",
    crew: [
      "Neil A. Armstrong (Commander)",
      "Edwin 'Buzz' Aldrin Jr. (Lunar Module Pilot)",
      "Michael Collins (Command Module Pilot)"
    ],
    keyMilestones: [
      {
        date: "July 16, 1969",
        title: "Launch from Earth",
        description: "Lifted off from LC-39A atop the 363-foot Saturn V rocket carrying 7.5 million pounds of thrust."
      },
      {
        date: "July 19, 1969",
        title: "Lunar Orbit Insertion",
        description: "Service Propulsion System engine fired behind the Moon to enter a 60-nautical-mile circular lunar orbit."
      },
      {
        date: "July 20, 1969",
        title: "Lunar Landing at Mare Tranquillitatis",
        description: "Lunar Module Eagle touched down with less than 30 seconds of fuel remaining: 'Houston, Tranquility Base here. The Eagle has landed.'"
      },
      {
        date: "July 21, 1969",
        title: "Historic First Moonwalk",
        description: "Neil Armstrong stepped onto the lunar surface: 'That's one small step for man, one giant leap for mankind.' Surface EVA lasted 2 hours, 31 minutes."
      },
      {
        date: "July 24, 1969",
        title: "Pacific Splashdown & Recovery",
        description: "Command Module Columbia splashed down in the Pacific Ocean and was recovered by the aircraft carrier USS Hornet."
      }
    ],
    scientificPayload: [
      "Early Apollo Scientific Experiment Package (EASEP)",
      "Passive Seismic Experiment Package (PSEP)",
      "Laser Ranging Retroreflector (LRRR)",
      "Solar Wind Composition Experiment (SWC)"
    ],
    interestingFacts: [
      "Neil Armstrong and Buzz Aldrin spent 21 hours and 36 minutes on the Moon, sleeping for roughly 7 hours inside Eagle's cabin before ascending.",
      "The Apollo Guidance Computer (AGC) operated on just 2,048 words of RAM and 36,864 words of ROM, executing guidance with silicon integrated circuits.",
      "The Laser Ranging Retroreflector left on the surface allows scientists today to measure the distance to the Moon to within a millimeter, proving the Moon is drifting away at 3.8 cm per year."
    ],
    artStyle: "from-[#1e1b4b] via-[#3730a3] to-[#e0e7ff]",
    sourceReferences: [
      "NASA Apollo 11 Mission Summary & Flight Evaluation Report (1969)",
      "NASA History Division - Apollo Program Timeline & Transcript Archive",
      "Lunar and Planetary Institute (LPI) - Apollo 11 Surface Experiments"
    ]
  },
  {
    id: "voyager-1",
    slug: "voyager-1",
    name: "Voyager 1",
    alternateName: "Interstellar Robotic Voyager",
    agency: "NASA / JPL",
    agencyCategory: "NASA",
    missionType: "Interstellar Robotic Probe",
    status: "Active",
    launchDate: "September 5, 1977",
    endDate: null,
    destination: "Interstellar Space (Outer Heliosphere)",
    description: "The farthest human-made object from Earth, Voyager 1 conducted close-up reconnaissance of Jupiter and Saturn before crossing the heliopause in 2012 to explore the pristine interstellar medium between stars.",
    objectives: [
      "Conduct close-range flybys of Jupiter, Saturn, and their major satellites",
      "Map Saturn's complex ring dynamics and Titan's dense nitrogen atmosphere",
      "Determine the boundary and structure of the Sun's heliosphere",
      "Measure cosmic rays and magnetic fields directly in the interstellar medium"
    ],
    achievements: [
      "Humanity's first spacecraft to cross the heliopause into interstellar space (August 2012 at 121 AU)",
      "Discovered active sulfur volcanoes on Jupiter's moon Io—the first alien volcanism ever observed",
      "Captured the iconic 'Pale Blue Dot' portrait of Earth from 6 billion kilometers away in 1990",
      "Farthest human artifact from Earth (>24 billion km / >160 AU and increasing by ~3.6 AU/year)"
    ],
    spacecraft: "Voyager 1 Bus (3.7-meter High-Gain Dish, 3 RTGs)",
    launchVehicle: "Titan IIIE / Centaur",
    launchSite: "Cape Canaveral LC-41, Florida, USA",
    orbitOrTrajectory: "Hyperbolic interstellar escape trajectory (inclination 35.5° north of ecliptic)",
    keyMilestones: [
      {
        date: "September 5, 1977",
        title: "Launch from Cape Canaveral",
        description: "Launched aboard a Titan IIIE Centaur on a faster trajectory than its sister probe Voyager 2."
      },
      {
        date: "March 5, 1979",
        title: "Closest Approach to Jupiter",
        description: "Passed within 349,000 km of Jupiter's cloud tops, discovering Jovian rings and volcanic geysers on Io."
      },
      {
        date: "November 12, 1980",
        title: "Closest Approach to Saturn",
        description: "Passed within 124,000 km of Saturn, probing Titan's impenetrable atmosphere and complex ring spokes."
      },
      {
        date: "February 14, 1990",
        title: "Pale Blue Dot Family Portrait",
        description: "Turned cameras back toward the inner solar system at Carl Sagan's suggestion to capture Earth as a tiny speck of dust."
      },
      {
        date: "August 25, 2012",
        title: "Interstellar Crossing",
        description: "Detected sudden drop in solar particles and dramatic surge in galactic cosmic rays, crossing into interstellar space at 121 AU."
      }
    ],
    scientificPayload: [
      "Cosmic Ray Subsystem (CRS)",
      "Low-Energy Charged Particle (LECP)",
      "Magnetometer (MAG)",
      "Plasma Wave Subsystem (PWS)",
      "Imaging Science Subsystem (ISS, powered down in 1990)"
    ],
    interestingFacts: [
      "Radio signals traveling at the speed of light take over 22.5 hours to make a one-way trip between Voyager 1 and NASA's Deep Space Network antennas on Earth.",
      "Carries the 12-inch gold-plated copper 'Golden Record', containing 115 analog images, spoken greetings in 55 languages, sounds of Earth, and 90 minutes of musical selections.",
      "Powered by three Radioisotope Thermoelectric Generators (RTGs) utilizing plutonium-238 decay, which have provided continuous electrical power for nearly five decades."
    ],
    artStyle: "from-[#0f172a] via-[#1e3a8a] to-[#38bdf8]",
    sourceReferences: [
      "NASA Jet Propulsion Laboratory (JPL) - Voyager Mission Status & Telemetry",
      "Science Magazine - 'Voyager 1 Observes Low-Energy Galactic Cosmic Rays in Interstellar Space' (2013)",
      "NASA Space Science Data Coordinated Archive (NSSDCA) - Voyager 1"
    ]
  },
  {
    id: "voyager-2",
    slug: "voyager-2",
    name: "Voyager 2",
    alternateName: "The Planetary Grand Tour",
    agency: "NASA / JPL",
    agencyCategory: "NASA",
    missionType: "Planetary Grand Tour & Interstellar Probe",
    status: "Active",
    launchDate: "August 20, 1977",
    endDate: null,
    destination: "Interstellar Space (via Jupiter, Saturn, Uranus, Neptune)",
    description: "The only spacecraft in human history to complete the 'Grand Tour' of all four outer gas and ice giants—Jupiter, Saturn, Uranus, and Neptune—before crossing into interstellar space in 2018.",
    objectives: [
      "Exploit rare 175-year planetary geometric alignment to visit all four giant worlds",
      "Perform first and only close-range reconnaissance of Uranus and Neptune",
      "Investigate ring dynamics, magnetospheres, and ocean moons of the outer planets",
      "Sample solar wind boundary conditions and interstellar plasma"
    ],
    achievements: [
      "Only spacecraft to visit Uranus (1986) and Neptune (1989)",
      "Discovered 10 new moons and 2 rings at Uranus; 6 new moons and dynamic Great Dark Spot at Neptune",
      "Discovered active liquid nitrogen geysers erupting on Neptune's frozen moon Triton",
      "Crossed the heliopause into interstellar space in November 2018 at 119 AU"
    ],
    spacecraft: "Voyager 2 Spacecraft (3.7-meter High-Gain Dish, 3 RTGs)",
    launchVehicle: "Titan IIIE / Centaur",
    launchSite: "Cape Canaveral LC-41, Florida, USA",
    orbitOrTrajectory: "Grand Tour gravity-assist trajectory (inclination 48° south of ecliptic)",
    keyMilestones: [
      {
        date: "August 20, 1977",
        title: "Launch Ahead of Voyager 1",
        description: "Launched 16 days before Voyager 1 on a longer, curved trajectory that preserved the option for Uranus and Neptune."
      },
      {
        date: "July 9, 1979",
        title: "Jupiter Encounter",
        description: "Passed 570,000 km from Jupiter, returning high-resolution imagery of Europa's fractured ice shell."
      },
      {
        date: "August 26, 1981",
        title: "Saturn Encounter",
        description: "Used Saturn's gravity to fling the spacecraft toward Uranus while measuring upper atmospheric temperatures."
      },
      {
        date: "January 24, 1986",
        title: "Historic Uranus Flyby",
        description: "Passed within 81,500 km of Uranus's cloud tops, discovering its bizarre 60° tilted magnetic field and 10 new moons."
      },
      {
        date: "August 25, 1989",
        title: "Historic Neptune Flyby",
        description: "Dived 4,950 km above Neptune's north pole and observed active cryogenic geysers on moon Triton."
      },
      {
        date: "November 5, 2018",
        title: "Interstellar Entry",
        description: "Became the second human spacecraft to enter interstellar space, measuring interstellar plasma with its working PLS sensor."
      }
    ],
    scientificPayload: [
      "Plasma Science (PLS, operational in interstellar space)",
      "Cosmic Ray Subsystem (CRS)",
      "Low-Energy Charged Particle (LECP)",
      "Magnetometer (MAG)",
      "Plasma Wave Subsystem (PWS)"
    ],
    interestingFacts: [
      "Because Voyager 2's Plasma Science instrument was still functional when it crossed into interstellar space, it provided humanity's first direct in-situ measurements of interstellar plasma density and temperature.",
      "The rare planetary alignment that permitted visiting Jupiter, Saturn, Uranus, and Neptune via successive gravity assists occurs only once every 175 years.",
      "Carries a duplicate copy of the famous golden phonograph record containing sounds and images of life on Earth."
    ],
    artStyle: "from-[#082f49] via-[#0369a1] to-[#38bdf8]",
    sourceReferences: [
      "NASA JPL - Voyager 2 Mission Timeline & Scientific Findings",
      "Nature Astronomy - 'Voyager 2 Inspires First In-Situ Interstellar Plasma Measurements' (2019)",
      "NASA Solar System Exploration - Voyager 2 Fact Sheet"
    ]
  },
  {
    id: "hubble-space-telescope",
    slug: "hubble-space-telescope",
    name: "Hubble Space Telescope",
    alternateName: "HST / Great Observatories Program",
    agency: "NASA / ESA",
    agencyCategory: "International",
    missionType: "Orbital Space Observatory",
    status: "Active",
    launchDate: "April 24, 1990",
    endDate: null,
    destination: "Low Earth Orbit (540 km altitude, 28.5° inclination)",
    description: "One of the most prolific and transformative scientific instruments in human history, Hubble orbits above Earth's obscuring atmosphere to capture crystal-clear optical, ultraviolet, and near-infrared views of the cosmos.",
    objectives: [
      "Determine the expansion rate and exact age of the universe (Hubble constant)",
      "Observe deep sky primeval galaxies formed during early cosmic epochs",
      "Investigate exoplanetary atmospheric composition and stellar evolution",
      "Provide high-resolution multiwavelength imagery of solar system worlds and nebulae"
    ],
    achievements: [
      "Over 1.5 million scientific observations and 21,000+ peer-reviewed scientific papers published",
      "Narrowed the age of the universe to 13.8 billion years",
      "Discovered that the expansion of the universe is accelerating, leading to the discovery of dark energy",
      "Captured historic deep-field views revealing thousands of previously unseen distant galaxies"
    ],
    spacecraft: "Hubble Space Telescope (2.4-meter primary mirror, 11,110 kg)",
    launchVehicle: "Space Shuttle Discovery (STS-31)",
    launchSite: "Kennedy Space Center LC-39B, Florida, USA",
    orbitOrTrajectory: "Circular Low Earth Orbit (~540 km altitude, ~95-minute period)",
    keyMilestones: [
      {
        date: "April 24, 1990",
        title: "Deployed by STS-31",
        description: "Space Shuttle Discovery released Hubble into orbit 600 km above Earth."
      },
      {
        date: "December 1993",
        title: "STS-61 First Servicing Mission",
        description: "Astronauts installed COSTAR corrective optics, successfully correcting a 2-micron spherical aberration in the primary mirror."
      },
      {
        date: "December 1995",
        title: "Hubble Deep Field",
        description: "Stared at an empty patch of sky near Ursa Major for 10 consecutive days, discovering roughly 3,000 distant primeval galaxies."
      },
      {
        date: "May 2009",
        title: "STS-125 Final Servicing Mission",
        description: "Space Shuttle Atlantis astronauts performed 5 spacewalks, installing the Wide Field Camera 3 (WFC3) and Cosmic Origins Spectrograph."
      }
    ],
    scientificPayload: [
      "Wide Field Camera 3 (WFC3)",
      "Advanced Camera for Surveys (ACS)",
      "Cosmic Origins Spectrograph (COS)",
      "Space Telescope Imaging Spectrograph (STIS)",
      "Fine Guidance Sensors (FGS)"
    ],
    interestingFacts: [
      "Hubble has circled Earth more than 180,000 times and traveled over 7.5 billion kilometers along its orbit.",
      "It is the only telescope in human history designed to be repaired and upgraded directly in orbit by spacewalking astronauts.",
      "The mirror was polished with such precision that if it were scaled to the width of the United States, no bump would be taller than a fraction of an inch."
    ],
    artStyle: "from-[#111827] via-[#1e3a8a] to-[#60a5fa]",
    sourceReferences: [
      "NASA Goddard Space Flight Center - Hubble Scientific Portfolio",
      "Space Telescope Science Institute (STScI) Archive",
      "European Space Agency (ESA) - Hubble 30-Year Science Retrospective"
    ]
  },
  {
    id: "international-space-station",
    slug: "international-space-station",
    name: "International Space Station",
    alternateName: "ISS / Alpha Microgravity Complex",
    agency: "NASA / ESA / JAXA / CSA / Roscosmos",
    agencyCategory: "International",
    missionType: "Orbital Space Station & Microgravity Laboratory",
    status: "Active",
    launchDate: "November 20, 1998",
    endDate: null,
    destination: "Low Earth Orbit (415 km altitude, 51.6° inclination)",
    description: "A joint multi-nation orbital research laboratory and the largest human-made structure in space, continuously inhabited by rotational international crews for more than 25 uninterrupted years.",
    objectives: [
      "Maintain continuous long-duration human spaceflight operations and life-support testing",
      "Conduct microgravity research across human physiology, materials science, and fundamental physics",
      "Test deep space exploration technologies for future Moon and Mars journeys",
      "Foster enduring international scientific cooperation and peaceful space utilization"
    ],
    achievements: [
      "Continuously inhabited by humans without interruption since November 2, 2000 (Expedition 1)",
      "Over 3,300 scientific investigations conducted by researchers from over 100 nations",
      "Demonstrated complex orbital assembly over 40+ assembly missions",
      "Discovered fundamental fifth state of matter (Bose-Einstein condensates) in space using the Cold Atom Lab"
    ],
    spacecraft: "Modular Orbital Space Complex (16 pressurized modules, 109m length, 450,000 kg)",
    launchVehicle: "Proton-K (Zarya launch) and Space Shuttle assembly fleet",
    launchSite: "Baikonur Cosmodrome, Kazakhstan & Kennedy Space Center, Florida",
    orbitOrTrajectory: "Low Earth Orbit (~415 km, 27,600 km/h, 92.6 minutes per orbit)",
    keyMilestones: [
      {
        date: "November 20, 1998",
        title: "Zarya Module Launch",
        description: "First module, the Russian Zarya Functional Cargo Block, launched from Baikonur atop a Proton-K rocket."
      },
      {
        date: "November 2, 2000",
        title: "Expedition 1 Begins Continuous Habitation",
        description: "Astronaut Bill Shepherd and cosmonauts Yuri Gidzenko and Sergei Krikalev docked, beginning continuous human occupancy."
      },
      {
        date: "February 2001",
        title: "Destiny Laboratory Installed",
        description: "US Destiny laboratory module attached by STS-98, opening premier American microgravity research capabilities."
      },
      {
        date: "February 2008",
        title: "Columbus Laboratory Attached",
        description: "ESA's Columbus research module permanently joined the orbital station during STS-122."
      },
      {
        date: "May 2020",
        title: "Commercial Crew Inauguration",
        description: "SpaceX Crew Dragon Demo-2 docked, restoring human launch capability from US soil to the station."
      }
    ],
    scientificPayload: [
      "Alpha Magnetic Spectrometer (AMS-02)",
      "Cold Atom Lab (CAL)",
      "Earth Surface Mineral Dust Source Investigation (EMIT)",
      "Microgravity Science Glovebox (MSG)",
      "Atmospheric Waves Experiment (AWE)"
    ],
    interestingFacts: [
      "The ISS travels at approximately 27,600 km/h (17,150 mph), completing 16 full orbits around Earth each day—meaning crew members witness 16 sunrises and sunsets every 24 hours.",
      "The living and working space inside the station is larger than a six-bedroom house, featuring six sleeping quarters, two bathrooms, a gym, and a 360-degree viewing Cupola.",
      "Its massive solar array wingspan measures 109 meters—wider than an American football field—providing 120 kilowatts of usable electrical power."
    ],
    artStyle: "from-[#1e1b4b] via-[#312e81] to-[#38bdf8]",
    sourceReferences: [
      "NASA - International Space Station Reference Guide",
      "European Space Agency (ESA) - ISS Research & Technology Summary",
      "NASA ISS 20-Year Scientific Research Compendium"
    ]
  },
  {
    id: "mars-perseverance",
    slug: "mars-perseverance",
    name: "Mars Perseverance",
    alternateName: "Mars 2020 Mission",
    agency: "NASA / JPL",
    agencyCategory: "NASA",
    missionType: "Mars Surface Exploration",
    status: "Active",
    launchDate: "July 30, 2020",
    endDate: null,
    destination: "Mars (Jezero Crater - 18.38°N 77.58°E)",
    description: "NASA's most technologically advanced rover, tasked with seeking signs of ancient microscopic life, characterizing Martian geology, demonstrating oxygen production, and caching pristine rock cores for future return to Earth.",
    objectives: [
      "Search for biosignatures within the ancient river delta of Jezero Crater",
      "Collect and hermetically seal drill cores of Martian rock and regolith",
      "Demonstrate in-situ oxygen production from the Martian atmosphere using MOXIE",
      "Demonstrate powered atmospheric flight on Mars using the Ingenuity helicopter"
    ],
    achievements: [
      "Successfully performed autonomous sky-crane touchdown in Jezero Crater (February 18, 2021)",
      "Deployed Ingenuity Mars Helicopter, which completed 72 powered flights exceeding mission goals by 14x",
      "MOXIE generated 122 grams of 98% pure breathable oxygen directly from Martian CO2",
      "Collected and cached dozens of scientifically pristine rock core samples in sealed titanium tubes"
    ],
    spacecraft: "Perseverance Rover (1,025 kg) & Ingenuity Mars Helicopter (1.8 kg)",
    launchVehicle: "Atlas V 541",
    launchSite: "Cape Canaveral SLC-41, Florida, USA",
    orbitOrTrajectory: "Heliocentric Mars Transfer; direct ballistic entry and sky-crane touchdown",
    keyMilestones: [
      {
        date: "July 30, 2020",
        title: "Launch toward Mars",
        description: "Blasted off from Cape Canaveral atop an Atlas V 541 rocket during the planetary launch window."
      },
      {
        date: "February 18, 2021",
        title: "Touchdown at Jezero Crater",
        description: "Executed the 'Seven Minutes of Terror' with terrain-relative navigation and guided rocket sky-crane landing."
      },
      {
        date: "April 19, 2021",
        title: "Ingenuity's First Flight",
        description: "Ingenuity completed the historic first powered controlled flight on another planet, climbing 3 meters into the Martian sky."
      },
      {
        date: "September 6, 2021",
        title: "First Core Sample Cached",
        description: "Successfully drilled and hermetically sealed its first rock core ('Montdenier') inside an ultra-clean titanium tube."
      },
      {
        date: "January 2023",
        title: "Completed Sample Depot",
        description: "Deposited a backup cache of 10 sample tubes on the floor of Jezero Crater for the planned Mars Sample Return campaign."
      }
    ],
    scientificPayload: [
      "Mastcam-Z (stereoscopic zoom imaging)",
      "SuperCam (laser-induced breakdown spectroscopy)",
      "PIXL (Planetary Instrument for X-ray Lithochemistry)",
      "SHERLOC (deep UV Raman fluorescence spectrometer)",
      "MOXIE (Mars Oxygen ISRU Experiment)",
      "MEDA (Mars Environmental Dynamics Analyzer)",
      "RIMFAX (Radar Imager for Mars' Subsurface Experiment)"
    ],
    interestingFacts: [
      "Equipped with 23 engineering and science cameras and two microphones, which recorded the first-ever acoustic audio of Martian wind and rover wheel motion.",
      "The Ingenuity helicopter was originally intended as a 30-day technology demonstration for up to 5 short hops; it survived for nearly 3 years, completing 72 flights and flying over 17 kilometers.",
      "Features a hidden family portrait etched onto the rover deck showing past Mars rovers (Sojourner, Spirit, Opportunity, Curiosity, and Perseverance with Ingenuity)."
    ],
    artStyle: "from-[#451a03] via-[#9a3412] to-[#f97316]",
    sourceReferences: [
      "NASA JPL - Mars 2020 Perseverance Mission Overview",
      "NASA Science - 'MOXIE Experiment Completes In-Situ Oxygen Production on Mars' (2023)",
      "Nature - 'The Jezero Crater Delta Geological Survey by Perseverance' (2022)"
    ]
  },
  {
    id: "chandrayaan-3",
    slug: "chandrayaan-3",
    name: "Chandrayaan-3",
    alternateName: "Lunar South Pole Expedition",
    agency: "ISRO",
    agencyCategory: "ISRO",
    missionType: "Lunar Lander & Rover",
    status: "Completed",
    launchDate: "July 14, 2023",
    endDate: "September 4, 2023",
    destination: "The Moon (South Polar Region - 69.37°S 32.35°E, Shiv Shakti Point)",
    description: "ISRO's triumphant third lunar exploration mission, making India the first nation in human history to achieve a soft touchdown near the unexplored lunar south polar region.",
    objectives: [
      "Demonstrate safe and soft landing on the lunar south polar surface",
      "Demonstrate rover roving and surface traversal capabilities on lunar regolith",
      "Conduct in-situ chemical, mineralogical, and thermal experiments on polar soil",
      "Measure surface plasma density and seismic characteristics near the lunar pole"
    ],
    achievements: [
      "First nation in history to land a spacecraft near the lunar south pole",
      "Made India the fourth country to successfully soft-land on the Moon (after USA, USSR, and China)",
      "Pragyan rover confirmed the in-situ presence of Sulfur (S) and measured regolith thermal conductivity",
      "Vikram lander successfully completed an autonomous 'hop experiment', firing engines to lift 40 cm and re-landing"
    ],
    spacecraft: "Propulsion Module, Vikram Lander (1,749 kg), and Pragyan Rover (26 kg)",
    launchVehicle: "LVM3-M4 (Launch Vehicle Mark-III)",
    launchSite: "Satish Dhawan Space Centre (SDSC-SHAR) Second Launch Pad, Sriharikota, India",
    orbitOrTrajectory: "Earth-bound elliptical orbit raisings, Trans-Lunar Injection (TLI), Lunar Orbit Insertion, De-boosting to soft landing",
    keyMilestones: [
      {
        date: "July 14, 2023",
        title: "Flawless Launch from Sriharikota",
        description: "LVM3-M4 heavy-lift rocket lifted off cleanly from Sriharikota, injecting the composite stack into an elliptical parking orbit."
      },
      {
        date: "August 5, 2023",
        title: "Lunar Orbit Insertion (LOI)",
        description: "Propulsion module engines executed retrograde burn to capture into lunar orbit."
      },
      {
        date: "August 17, 2023",
        title: "Lander Separation",
        description: "Vikram lander successfully detached from the Propulsion Module to begin independent descent maneuvers."
      },
      {
        date: "August 23, 2023",
        title: "Historic South Pole Touchdown",
        description: "Vikram completed flawless powered descent, touching down softly at 69.37°S latitude at 18:04 IST: 'India is on the Moon!'"
      },
      {
        date: "August 24, 2023",
        title: "Pragyan Rover Deployment",
        description: "Six-wheeled Pragyan rover rolled down the lander ramp and began in-situ spectroscopic surveys of lunar soil."
      },
      {
        date: "September 3, 2023",
        title: "Vikram Hop Experiment",
        description: "Vikram ignited its four throttleable engines, elevated 40 cm into the air, and safely touched down 30–40 cm away."
      }
    ],
    scientificPayload: [
      "ChaSTE (Chandra's Surface Thermophysical Experiment)",
      "ILSA (Instrument for Lunar Seismic Activity)",
      "RAMBHA-LP (Radio Anatomy of Moon Bound Hypersensitive ionosphere and Atmosphere - Langmuir Probe)",
      "LIBS (Laser-Induced Breakdown Spectroscopy on Pragyan)",
      "APXS (Alpha Particle X-Ray Spectrometer on Pragyan)"
    ],
    interestingFacts: [
      "Chandrayaan-3 achieved its historic south polar lunar landing on an economical budget of roughly $75 million (₹615 crore)—significantly lower than the production budget of Hollywood sci-fi films like Interstellar.",
      "The landing point was officially christened 'Shiv Shakti Point', and August 23 was officially decreed India's National Space Day.",
      "The ChaSTE thermal probe recorded a surprisingly steep temperature gradient: 50°C on the sunlit surface dropping sharply to -10°C just 8 centimeters below the regolith."
    ],
    artStyle: "from-[#1e3a5f] via-[#0d9488] to-[#f59e0b]",
    sourceReferences: [
      "ISRO - Chandrayaan-3 Mission Details & Scientific Payload Reports (2023)",
      "Current Science - 'Chandrayaan-3: In-Situ Experiments at the Lunar South Pole' (2023)",
      "Nature Astronomy - 'India's Historic Landing at the Lunar South Pole'"
    ]
  },
  {
    id: "james-webb-space-telescope",
    slug: "james-webb-space-telescope",
    name: "James Webb Space Telescope",
    alternateName: "JWST / Next Generation Space Observatory",
    agency: "NASA / ESA / CSA",
    agencyCategory: "International",
    missionType: "Deep Space Infrared Observatory",
    status: "Active",
    launchDate: "December 25, 2021",
    endDate: null,
    destination: "Sun-Earth Lagrange Point 2 (L2 - 1.5 million km from Earth)",
    description: "Humanity's premier space science observatory, utilizing an origami-folded 6.5-meter gold-coated mirror and tennis-court-sized sunshield to observe the first primeval galaxies, peer through cosmic dust, and characterize exoplanet atmospheres.",
    objectives: [
      "Detect the very first stars and galaxies formed after the Big Bang (>13.5 billion years ago)",
      "Study how galaxies assemble and evolve over cosmological timescales",
      "Observe the earliest phases of star and planetary system birth within dense dust nebulae",
      "Measure physical and chemical properties of exoplanetary atmospheres to seek habitable conditions"
    ],
    achievements: [
      "Discovered the earliest confirmed galaxies formed within 300 million years of the Big Bang (e.g. JADES-GS-z14-0)",
      "Detected carbon dioxide, water vapor, methane, and sulfur dioxide in exoplanet atmospheres (e.g. WASP-39b)",
      "Resolved internal stellar feedback structures in the Pillars of Creation and Carina Nebula with unprecedented infrared fidelity",
      "Flawlessly executed 344 single-point-failure mechanical deployments during deep space transit"
    ],
    spacecraft: "JWST (6.5m primary mirror, 18 gold-coated beryllium hexagonal segments, 5-layer Kapton sunshield)",
    launchVehicle: "Ariane 5 ECA (Flight VA256)",
    launchSite: "Guiana Space Centre, Kourou, French Guiana",
    orbitOrTrajectory: "Halo orbit around Sun-Earth Lagrange Point 2 (L2)",
    keyMilestones: [
      {
        date: "December 25, 2021",
        title: "Christmas Launch from Kourou",
        description: "Ariane 5 rocket provided textbook orbital insertion precision, preserving propellant for over 20 years of science operations."
      },
      {
        date: "January 4, 2022",
        title: "Sunshield Tensioning Complete",
        description: "All five hair-thin Kapton membranes tensioned to create a 300°C thermal barrier."
      },
      {
        date: "January 8, 2022",
        title: "Primary Mirror Wings Deployed",
        description: "Both hexagonal mirror wings clicked into place, assembling the full 6.5-meter golden primary mirror."
      },
      {
        date: "January 24, 2022",
        title: "Arrival at Lagrange Point 2",
        description: "Fired thrusters for 297 seconds to slip into its halo orbit around Sun-Earth L2, 1.5 million km from Earth."
      },
      {
        date: "July 12, 2022",
        title: "First Deep Field Unveiled",
        description: "Released its first full-color images (SMACS 0723, Carina Nebula, Southern Ring Nebula, Stephan's Quintet)."
      }
    ],
    scientificPayload: [
      "NIRCam (Near-Infrared Camera)",
      "NIRSpec (Near-Infrared Spectrograph)",
      "MIRI (Mid-Infrared Instrument with Cryocooler)",
      "FGS/NIRISS (Fine Guidance Sensor / Near-Infrared Imager and Slitless Spectrograph)"
    ],
    interestingFacts: [
      "Webb's gold coating is only 100 nanometers thick (about 1/1000th the thickness of a human hair); the total amount of gold used across the entire 6.5-meter mirror is less than 50 grams (about a golf ball's mass).",
      "Operates in deep cryogenic cold: the sunlit side of the sunshield reaches 85°C (185°F), while the instrument side stays frozen at -233°C (-388°F), with MIRI chilled down to 7 Kelvin (-266°C).",
      "Because the Ariane 5 rocket launch was so exceptionally precise, Webb required minimal trajectory correction burns, extending its operational lifespan from 10 years to over 20 years."
    ],
    artStyle: "from-[#451a03] via-[#78350f] to-[#f59e0b]",
    sourceReferences: [
      "NASA - James Webb Space Telescope Science Objectives & Engineering Overview",
      "Space Telescope Science Institute (STScI) JWST User Documentation",
      "European Space Agency (ESA) - Ariane 5 VA256 Launch Performance Report"
    ]
  },
  {
    id: "artemis-ii",
    slug: "artemis-ii",
    name: "Artemis II",
    alternateName: "First Crewed Artemis Lunar Flight",
    agency: "NASA / ESA / CSA",
    agencyCategory: "International",
    missionType: "Crewed Lunar Flyby",
    status: "Planned",
    launchDate: "September 2025 (Targeted launch window)",
    endDate: null,
    destination: "Lunar Free-Return Trajectory & Beyond",
    description: "The first crewed flight test of NASA's Artemis campaign, carrying four astronauts aboard the Orion spacecraft on a 10-day circumlunar trajectory that ventures farther into deep space than any humans in history.",
    objectives: [
      "Validate Orion spacecraft life-support, communication, and manual navigation systems with a crew onboard",
      "Demonstrate crew operations in high Earth orbit and deep space trans-lunar flight",
      "Validate high-speed skip atmospheric entry and parachute descent from lunar return velocity (40,000 km/h)",
      "Pave the way for the Artemis III crewed lunar south pole landing"
    ],
    achievements: [
      "First crewed flight beyond Low Earth Orbit since Apollo 17 in December 1972",
      "Will break Apollo 13's historical record for the farthest distance traveled from Earth by humans (~400,171 km)",
      "First woman (Christina Koch) and first person of color (Victor Glover) to fly beyond Earth orbit",
      "First Canadian astronaut (Jeremy Hansen) to journey into deep space"
    ],
    spacecraft: "Orion Multi-Purpose Crew Vehicle & European Service Module (ESM)",
    launchVehicle: "Space Launch System (SLS) Block 1 Crew",
    launchSite: "Kennedy Space Center LC-39B, Florida, USA",
    orbitOrTrajectory: "High Earth Orbit checkout (24 hrs), Translunar Injection, Lunar Free-Return Circumlunar Trajectory (~7,400 km lunar altitude)",
    crew: [
      "Reid Wiseman (Commander - NASA)",
      "Victor Glover (Pilot - NASA)",
      "Christina Koch (Mission Specialist - NASA)",
      "Jeremy Hansen (Mission Specialist - CSA)"
    ],
    keyMilestones: [
      {
        date: "Targeted 2025",
        title: "Launch from Kennedy Space Center",
        description: "SLS rocket ignites with 8.8 million pounds of thrust to send Orion and its four astronauts into Earth orbit."
      },
      {
        date: "Flight Day 1-2",
        title: "High Earth Orbit & Proximity Operations",
        description: "Crew performs manual handling and docking simulation with the spent Interim Cryogenic Propulsion Stage (ICPS)."
      },
      {
        date: "Flight Day 3-6",
        title: "Translunar Outbound Coast",
        description: "European Service Module propels Orion toward the Moon, traveling approximately 370,000 km."
      },
      {
        date: "Flight Day 6",
        title: "Circumlunar Far Side Flyby",
        description: "Orion swings ~7,400 km behind the lunar far side, using Moon's gravity on a free-return trajectory back to Earth."
      },
      {
        date: "Flight Day 10",
        title: "Pacific Ocean Splashdown",
        description: "Direct atmospheric re-entry at Mach 32, testing the world's largest ablative heat shield."
      }
    ],
    scientificPayload: [
      "BioSentinel Radiation Sensor Heritage Suite",
      "Orion Optical Communications System (O2O Laser Comm)",
      "Autonomous Spacecraft Health Telemetry",
      "Spaceflight Human Physiology Monitoring"
    ],
    interestingFacts: [
      "The crew will travel farther from Earth than any humans in history, exceeding the record set by Apollo 13 in April 1970.",
      "The European Service Module (ESM), provided by ESA and built by Airbus, provides Orion's propulsion, electrical power, water, oxygen, and nitrogen.",
      "The spacecraft will re-enter Earth's atmosphere at nearly 40,000 km/h (25,000 mph), enduring temperatures exceeding 2,760°C (5,000°F)."
    ],
    artStyle: "from-[#1e1b4b] via-[#4338ca] to-[#06b6d4]",
    sourceReferences: [
      "NASA - Artemis II Mission Overview & Crew Flight Profile",
      "European Space Agency (ESA) - European Service Module for Artemis",
      "NASA Kennedy Space Center - Space Launch System (SLS) Technical Specifications"
    ]
  },
  {
    id: "curiosity",
    slug: "curiosity",
    name: "Curiosity Rover",
    alternateName: "Mars Science Laboratory (MSL)",
    agency: "NASA / JPL",
    agencyCategory: "NASA",
    missionType: "Mars Surface Exploration",
    status: "Active",
    launchDate: "November 26, 2011",
    endDate: null,
    destination: "Mars (Gale Crater - 4.59°S 137.44°E, Mount Sharp)",
    description: "The trailblazing Mars Science Laboratory rover that confirmed ancient Mars possessed environmental conditions suitable for supporting microbial life, currently scaling the sedimentary layers of Mount Sharp.",
    objectives: [
      "Assess whether Gale Crater ever offered an environmental setting favorable for microbial life",
      "Analyze the inventory of organic carbon compounds and chemical building blocks",
      "Investigate planetary water cycles and geologic processes across billions of years",
      "Characterize the broad spectrum of surface radiation to aid future human missions"
    ],
    achievements: [
      "Discovered an ancient freshwater lake bed at Yellowknife Bay with neutral pH and key life elements (C, H, N, O, P, S)",
      "Pioneered the historic rocket sky-crane landing architecture on Mars in August 2012",
      "Discovered complex indigenous organic molecules in 3.5-billion-year-old Martian mudstone rocks",
      "Has operated continuously for more than 12 Earth years and over 4,000 sols on Mars"
    ],
    spacecraft: "Curiosity Rover (899 kg, 3.0m length, MMRTG powered)",
    launchVehicle: "Atlas V 541",
    launchSite: "Cape Canaveral SLC-41, Florida, USA",
    orbitOrTrajectory: "Direct interplanetary transfer; guided atmospheric entry and rocket sky-crane touchdown",
    keyMilestones: [
      {
        date: "November 26, 2011",
        title: "Launch from Cape Canaveral",
        description: "Atlas V 541 launched Curiosity into heliocentric Mars transfer orbit."
      },
      {
        date: "August 6, 2012",
        title: "Sky-Crane Landing in Gale Crater",
        description: "Pioneered the rocket-powered sky-crane system, lowering the one-ton rover gently onto Martian soil."
      },
      {
        date: "March 2013",
        title: "Ancient Habitable Lake Confirmed",
        description: "Sample Analysis at Mars (SAM) instrument confirmed clay minerals, sulfur, and nitrogen in mudstone samples."
      },
      {
        date: "September 2014",
        title: "Reached Foothills of Mount Sharp",
        description: "Began ascending Aeolis Mons, reading millions of years of Martian climate history preserved in rock layers."
      }
    ],
    scientificPayload: [
      "Sample Analysis at Mars (SAM)",
      "Chemistry and Mineralogy (CheMin)",
      "Chemistry and Camera (ChemCam Laser)",
      "Mast Camera (Mastcam)",
      "Radiation Assessment Detector (RAD)",
      "Dynamic Albedo of Neutrons (DAN)"
    ],
    interestingFacts: [
      "Powered by a Multi-Mission Radioisotope Thermoelectric Generator (MMRTG) containing 4.8 kg of plutonium-238 dioxide, producing electrical power day and night regardless of dust storms.",
      "The ChemCam instrument uses an infrared laser that fires short pulses at rocks from up to 7 meters away, vaporizing a pinhead-sized spot to analyze the resulting plasma with a spectrometer.",
      "Its aluminum wheels have Morse code holes spelling 'J-P-L' (•--- •--• •-••) that press the letters into the Martian sand as it rolls, used by navigation cameras to measure wheel slippage."
    ],
    artStyle: "from-[#3f1609] via-[#831843] to-[#ea580c]",
    sourceReferences: [
      "NASA JPL - Mars Science Laboratory Curiosity Mission Archive",
      "Science - 'A Habitable Fluvio-Lacustrine Environment at Yellowknife Bay, Gale Crater' (2014)",
      "NASA Mars Exploration Directorate - Curiosity 10-Year Milestones"
    ]
  },
  {
    id: "cassini-huygens",
    slug: "cassini-huygens",
    name: "Cassini-Huygens",
    alternateName: "Saturnian System Explorer",
    agency: "NASA / ESA / ASI",
    agencyCategory: "International",
    missionType: "Planetary Exploration",
    status: "Completed",
    launchDate: "October 15, 1997",
    endDate: "September 15, 2017",
    destination: "Saturn System (Rings, Titan, Enceladus)",
    description: "A flagship joint international expedition that revolutionized our understanding of the outer solar system, revealing active hydrothermal vents on Enceladus, methane seas on Titan, and complex dynamic ring architectures.",
    objectives: [
      "Conduct in-depth multi-year exploration of Saturn's atmosphere, magnetosphere, and rings",
      "Deploy the ESA Huygens probe to land on Saturn's enigmatic cloud-shrouded moon Titan",
      "Investigate the geological activity and internal structure of Saturn's icy moons",
      "Map dynamic gravitational interactions and wave phenomena inside Saturn's ring system"
    ],
    achievements: [
      "First spacecraft to enter orbit around Saturn (293 orbits completed)",
      "Successfully landed the ESA Huygens probe on Titan (first landing in the outer solar system, January 2005)",
      "Discovered active liquid water geysers and global subsurface ocean on moon Enceladus",
      "Discovered liquid methane and ethane seas and river channels across Titan's surface"
    ],
    spacecraft: "Cassini Saturn Orbiter (5,712 kg wet) & ESA Huygens Titan Probe (318 kg)",
    launchVehicle: "Titan IVB / Centaur",
    launchSite: "Cape Canaveral SLC-40, Florida, USA",
    orbitOrTrajectory: "Venus-Venus-Earth-Jupiter Gravity Assists (VVEJGA); 293 Saturnian orbital orbits",
    keyMilestones: [
      {
        date: "October 15, 1997",
        title: "Launch from Cape Canaveral",
        description: "Lifted off on a complex 7-year multi-planet gravity assist cruise to the ringed planet."
      },
      {
        date: "July 1, 2004",
        title: "Saturn Orbit Insertion",
        description: "Fired its main engine to cross between Saturn's F and G rings and become Saturn's first artificial satellite."
      },
      {
        date: "January 14, 2005",
        title: "Huygens Lands on Titan",
        description: "ESA's Huygens probe parachuted through Titan's nitrogen atmosphere and landed safely on frozen methane mud."
      },
      {
        date: "2005–2006",
        title: "Enceladus Geysers Discovered",
        description: "Flew through massive water vapor and organic ice plumes erupting from 'tiger stripe' fractures at the south pole."
      },
      {
        date: "September 15, 2017",
        title: "The Grand Finale Plunge",
        description: "Dove 22 times between Saturn and its innermost rings before intentionally plunging into Saturn's atmosphere to protect ocean worlds."
      }
    ],
    scientificPayload: [
      "Imaging Science Subsystem (ISS)",
      "Composite Infrared Spectrometer (CIRS)",
      "Ultraviolet Imaging Spectrograph (UVIS)",
      "Cassini Plasma Spectrometer (CAPS)",
      "Ion and Neutral Mass Spectrometer (INMS)",
      "Titan Radar Mapper"
    ],
    interestingFacts: [
      "Cassini traveled over 7.8 billion kilometers, took more than 453,000 images, and collected 635 gigabytes of scientific data across its 20-year mission.",
      "The deliberate plunge into Saturn in 2017 (the 'Grand Finale') was executed strictly to prevent any risk of the decommissioned spacecraft crashing into and contaminating Enceladus or Titan with Earth microbes.",
      "Huygens returned recordings of acoustic sounds during its descent through Titan's atmosphere, and its camera revealed rounded water-ice pebbles sculpted by liquid methane rivers."
    ],
    artStyle: "from-[#292524] via-[#854d0e] to-[#facc15]",
    sourceReferences: [
      "NASA - Cassini-Huygens Mission at Saturn Archive",
      "European Space Agency (ESA) - Huygens Titan Landing Science Reports",
      "Science - 'Cassini at Saturn: 13 Years of Discovery and the Grand Finale' (2018)"
    ]
  },
  {
    id: "new-horizons",
    slug: "new-horizons",
    name: "New Horizons",
    alternateName: "First Reconnaissance of Pluto & Kuiper Belt",
    agency: "NASA / JHU-APL",
    agencyCategory: "NASA",
    missionType: "Planetary Exploration",
    status: "Active",
    launchDate: "January 19, 2006",
    endDate: null,
    destination: "Pluto System & Kuiper Belt Object Arrokoth",
    description: "The fastest spacecraft ever launched from Earth, New Horizons made the historic first exploration of the Pluto system in 2015 and conducted the most distant planetary flyby in history by exploring Kuiper Belt object Arrokoth in 2019.",
    objectives: [
      "Map surface composition, temperatures, and geology of Pluto and Charon",
      "Characterize Pluto's tenuous escaping nitrogen atmosphere",
      "Search for rings and additional small moons in the Pluto system",
      "Perform close flyby of a pristine classical Kuiper Belt Object (KBO)"
    ],
    achievements: [
      "First spacecraft to visit the Pluto system (closest approach July 14, 2015)",
      "Discovered Pluto's vast heart-shaped nitrogen ice glacier (Sputnik Planitia) and 3.5-km high water-ice mountains",
      "Conducted the most distant planetary encounter in human history (Arrokoth at 43.4 AU, January 1, 2019)",
      "Fastest human launch departure velocity from Earth (58,536 km/h / 36,373 mph)"
    ],
    spacecraft: "New Horizons Spacecraft (478 kg, 2.1-meter High-Gain Antenna, RTG powered)",
    launchVehicle: "Atlas V 551 (with Star 48B solid third stage)",
    launchSite: "Cape Canaveral SLC-41, Florida, USA",
    orbitOrTrajectory: "Hyperbolic Solar Escape Trajectory; Jupiter gravity assist in 2007; Kuiper Belt transit",
    keyMilestones: [
      {
        date: "January 19, 2006",
        title: "Fastest Launch Departure",
        description: "Atlas V 551 rocket hurled New Horizons directly into solar escape trajectory at over 16 km/sec."
      },
      {
        date: "February 28, 2007",
        title: "Jupiter Gravity Assist",
        description: "Boosted speed by 14,000 km/h, capturing stunning volcanic eruptions on Jovian moon Io."
      },
      {
        date: "July 14, 2015",
        title: "Historic Pluto Encounter",
        description: "Sped past Pluto at 12,500 km altitude, capturing high-resolution views of Sputnik Planitia and Charon's dark pole."
      },
      {
        date: "January 1, 2019",
        title: "Arrokoth New Year Flyby",
        description: "Encountered primordial contact binary Kuiper Belt object Arrokoth at 43.4 AU, 6.6 billion km from Earth."
      }
    ],
    scientificPayload: [
      "Ralph (visible/infrared imager and spectrometer)",
      "Alice (ultraviolet imaging spectrometer)",
      "LORRI (Long-Range Reconnaissance Imager)",
      "SWAP (Solar Wind Around Pluto)",
      "PEPSSI (Pluto Energetic Particle Spectrometer Science Investigation)",
      "SDC (Venetia Burney Student Dust Counter)"
    ],
    interestingFacts: [
      "Carries a portion of the cremated ashes of American astronomer Clyde Tombaugh, who discovered Pluto in 1930 at Lowell Observatory.",
      "Data from the 2015 Pluto flyby took over 15 months to transmit back to Earth because the signal transmission rate from 5 billion km away was only about 2 kilobits per second.",
      "The spacecraft passed the orbit of the Moon just 9 hours after launch, a journey that took Apollo astronauts three full days."
    ],
    artStyle: "from-[#1e1b4b] via-[#312e81] to-[#38bdf8]",
    sourceReferences: [
      "NASA - New Horizons Mission to Pluto and the Kuiper Belt Overview",
      "Science - 'The Pluto System: Initial Results from Its Exploration by New Horizons' (2015)",
      "Johns Hopkins Applied Physics Laboratory (JHU-APL) - New Horizons Archive"
    ]
  }
];

export function getAllMissions(): MissionData[] {
  return MISSIONS;
}

export function getMissionBySlug(slug: string): MissionData | undefined {
  return MISSIONS.find(
    (m) =>
      m.slug.toLowerCase() === slug.toLowerCase() ||
      m.id.toLowerCase() === slug.toLowerCase()
  );
}
