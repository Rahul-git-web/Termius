import { AstronautData } from "@/types";

export const ASTRONAUTS_DATA: AstronautData[] = [
  {
    id: "neil-armstrong",
    slug: "neil-armstrong",
    name: "Neil Armstrong",
    alternateName: "Neil Alden Armstrong",
    nationality: "American",
    agency: "NASA",
    agencyCategory: "NASA",
    status: "Deceased",
    title: "Astronaut",
    birthDate: "August 5, 1930",
    deathDate: "August 25, 2012",
    role: "Commander / Naval Aviator / Research Test Pilot",
    selectionYear: 1962,
    spaceflightCount: 2,
    spacewalkCount: 1,
    totalSpacewalkTime: "2 hours, 31 minutes",
    totalTimeInSpace: "8 days, 14 hours, 12 minutes",
    portraitPath: "/images/astronauts/neil-armstrong.svg",
    artStyle: "apollo-commander",
    biography:
      "Neil Alden Armstrong was an American astronaut, aeronautical engineer, naval aviator, test pilot, and university professor who became the first human being to walk on the surface of the Moon on July 20, 1969. Born in Wapakoneta, Ohio, Armstrong developed a lifelong fascination with flight from an early age, earning his student flight certificate at age 16 before his driver's license. After flying 78 combat missions in the Korean War with the U.S. Navy, he served as a civilian experimental test pilot for the National Advisory Committee for Aeronautics (NACA) and NASA at Dryden Flight Research Center, flying rocket aircraft including the supersonic X-15 to altitudes above 200,000 feet.\n\nSelected into NASA's second astronaut group ('The New Nine') in 1962, Armstrong commanded Gemini 8 in March 1966, performing the first successful docking of two spacecraft in orbit with the Agena target vehicle before heroically recovering the spacecraft from a catastrophic rolling thruster emergency. On Apollo 11, alongside Lunar Module Pilot Buzz Aldrin and Command Module Pilot Michael Collins, Armstrong manually piloted the Lunar Module Eagle past a boulder-strewn crater to touch down safely at the Sea of Tranquility, uttering the monumental words: 'Houston, Tranquility Base here. The Eagle has landed.' After stepping onto the lunar regolith, his legendary transmission echoed across planet Earth: 'That's one small step for [a] man, one giant leap for mankind.'",
    careerSummary:
      "U.S. Navy fighter pilot, NASA X-15 research test pilot, Command Pilot of Gemini 8, and Commander of the historic Apollo 11 lunar landing.",
    achievements: [
      "First human to set foot on the lunar surface (July 20, 1969).",
      "Successfully performed the world's first orbital spacecraft docking (Gemini 8 / Agena target vehicle, 1966).",
      "Safely navigated and hand-landed the Lunar Module Eagle with less than 45 seconds of descent fuel remaining.",
      "Recipient of the Presidential Medal of Freedom, the Congressional Space Medal of Honor, and the Congressional Gold Medal.",
      "Logged over 2,400 hours in more than 200 different aircraft models, including high-speed rocket planes."
    ],
    interestingFacts: [
      "Carried a piece of wood from the left propeller and fabric from the wing of the Wright Brothers' 1903 Flyer to the Moon in his personal preference kit.",
      "Applied for NASA's astronaut selection past the official deadline; his application was quietly slipped into the consideration pile by a sympathetic colleague who knew his flying brilliance.",
      "Maintained a calm heart rate of 110 beats per minute during the critical manual lunar touchdown at the Sea of Tranquility.",
      "After NASA, Armstrong taught aeronautical engineering as a dedicated professor at the University of Cincinnati and lived privately on an Ohio farm."
    ],
    missions: [
      {
        name: "Gemini 8",
        role: "Command Pilot",
        year: 1966,
        description: "Achieved first orbital docking with an uncrewed Agena target vehicle; overcame severe thruster roll emergency through immediate cool-headed reentry piloting.",
        craftOrStation: "Gemini SC-8"
      },
      {
        name: "Apollo 11",
        role: "Commander",
        year: 1969,
        missionSlug: "apollo-11",
        description: "First human lunar landing expedition. Landed Lunar Module Eagle at Mare Tranquillitatis and performed the first extravehicular exploration on the Moon.",
        craftOrStation: "Lunar Module Eagle / CSM Columbia"
      }
    ],
    sourceReferences: [
      "NASA Historical Reference Collection — Apollo 11 Mission Overview & Transcripts",
      "NASA Johnson Space Center Oral History Project — Neil A. Armstrong Interview",
      "Smithsonian National Air and Space Museum — Apollo 11 Flight Crew Registry"
    ]
  },
  {
    id: "buzz-aldrin",
    slug: "buzz-aldrin",
    name: "Buzz Aldrin",
    alternateName: "Edwin Eugene Aldrin Jr.",
    nationality: "American",
    agency: "NASA",
    agencyCategory: "NASA",
    status: "Historical",
    title: "Astronaut",
    birthDate: "January 20, 1930",
    deathDate: null,
    role: "Lunar Module Pilot / USAF Colonel / Mechanical Engineer",
    selectionYear: 1963,
    spaceflightCount: 2,
    spacewalkCount: 3,
    totalSpacewalkTime: "7 hours, 52 minutes",
    totalTimeInSpace: "12 days, 1 hour, 52 minutes",
    portraitPath: "/images/astronauts/buzz-aldrin.svg",
    artStyle: "apollo-lmp",
    biography:
      "Edwin 'Buzz' Aldrin Jr. is an American engineer, former astronaut, and decorated U.S. Air Force fighter pilot who served as Lunar Module Pilot on Apollo 11, becoming the second person to walk on the Moon on July 20, 1969. Born in Montclair, New Jersey, Aldrin graduated third in his class from the United States Military Academy at West Point in 1951 before flying 66 combat missions during the Korean War, earning two Distinguished Flying Crosses. He went on to earn a Doctor of Science (Sc.D.) in Astronautics from the Massachusetts Institute of Technology (MIT) in 1963; his groundbreaking doctoral thesis on line-of-sight piloted rendezvous techniques earned him the affectionate moniker 'Dr. Rendezvous' from his astronaut peers.\n\nSelected in NASA Astronaut Group 3, Aldrin flew as pilot of Gemini 12 alongside Jim Lovell in November 1966. On Gemini 12, Aldrin pioneered underwater neutral buoyancy training techniques to master orbital extravehicular activity (EVA), spending a record-breaking five and a half hours outside the spacecraft and solving the exhaustion crises that had plagued earlier spacewalkers. On Apollo 11, Aldrin stepped onto the Moon minutes after Neil Armstrong, describing the pristine lunar vista in two enduring words: 'Magnificent desolation.' In his post-NASA career, Aldrin devised the 'Aldrin Cycler'—a specialized orbital trajectory allowing spacecraft to cycle continuously between Earth and Mars using minimal propellant.",
    careerSummary:
      "USAF fighter pilot, MIT doctor of astronautics, Gemini 12 EVA pioneer, and Apollo 11 Lunar Module Pilot who co-established humanity's first lunar base.",
    achievements: [
      "Second human to walk on the Moon, logging 2 hours and 15 minutes on the lunar surface during Apollo 11.",
      "Pioneered underwater neutral buoyancy training methods that made complex spacewalks safe and viable for all future space programs.",
      "Took the first space selfie during his extravehicular activity on Gemini 12 in 1966.",
      "Conceived the 'Aldrin Cycler' interplanetary orbital architecture for sustainable crewed missions to Mars.",
      "Awarded the Presidential Medal of Freedom, Congressional Gold Medal, and inducted into the National Aviation Hall of Fame."
    ],
    interestingFacts: [
      "Administered the first private religious communion ceremony on the Moon inside Lunar Module Eagle before stepping outside.",
      "Earned the childhood nickname 'Buzz' because his younger sister pronounced 'brother' as 'buzzer'.",
      "His mother's maiden name was Marion Moon, a remarkable serendipity in light of his historic destination.",
      "Repaired a broken circuit breaker inside the lunar module using a felt-tip pen, enabling Eagle's ascent engine to fire and return them safely to lunar orbit."
    ],
    missions: [
      {
        name: "Gemini 12",
        role: "Pilot",
        year: 1966,
        description: "Final mission of the Gemini program. Conducted three EVAs totaling 5.5 hours, proving that astronauts can perform physical work in orbit without debilitating exhaustion.",
        craftOrStation: "Gemini SC-12"
      },
      {
        name: "Apollo 11",
        role: "Lunar Module Pilot",
        year: 1969,
        missionSlug: "apollo-11",
        description: "First crewed lunar landing. Piloted LM Eagle to touchdown and spent over two hours setting up scientific experiments and deploying the Early Apollo Scientific Experiments Package (EASEP).",
        craftOrStation: "Lunar Module Eagle / CSM Columbia"
      }
    ],
    sourceReferences: [
      "NASA Biographical Data — Edwin E. Aldrin Jr.",
      "MIT Department of Aeronautics and Astronautics Archives — Dr. Rendezvous Thesis",
      "Apollo 11 Flight Journal — NASA Historical Reference"
    ]
  },
  {
    id: "yuri-gagarin",
    slug: "yuri-gagarin",
    name: "Yuri Gagarin",
    alternateName: "Yuri Alekseyevich Gagarin",
    nationality: "Soviet",
    agency: "Soviet Space Program",
    agencyCategory: "Soviet / Roscosmos",
    status: "Deceased",
    title: "Cosmonaut",
    birthDate: "March 9, 1934",
    deathDate: "March 27, 1968",
    role: "Cosmonaut / Senior Lieutenant, Soviet Air Forces",
    selectionYear: 1960,
    spaceflightCount: 1,
    spacewalkCount: 0,
    totalTimeInSpace: "1 hour, 48 minutes",
    portraitPath: "/images/astronauts/yuri-gagarin.svg",
    artStyle: "vostok-pioneer",
    biography:
      "Yuri Alekseyevich Gagarin was a Soviet pilot and cosmonaut who became the first human being to journey into outer space and the first to orbit the Earth on April 12, 1961. Born in the village of Klushino in the Smolensk Oblast of the Russian SFSR, Gagarin grew up enduring harsh Nazi occupation during World War II. He studied foundry metallurgy before enrolling at a flying club in Saratov, where his extraordinary pilot instincts earned him admission to the First Chkalovsky Military Aviation Pilots School in Orenburg, flying MiG-15 jet fighters near the Arctic border with Norway.\n\nIn 1960, Gagarin was selected among 20 elite fighter pilots for the Soviet Union's pioneering cosmonaut corps ('Sochi Six'). Chief Designer Sergei Korolev championed Gagarin for his physical stamina, psychological calm, and modest charm. At 09:07 Moscow time on April 12, 1961, Vostok 3KA-3 lifted off from Baikonur Cosmodrome atop an R-7 rocket. Gagarin shouted his informal call 'Poyekhali!' ('Let's go!'), ascending into the void under the callsign 'Kedr' (Cedar). His 108-minute single-orbit flight reached an apogee of 327 kilometers. Overlooking our globe, he observed: 'The Earth is blue. How wonderful. It is amazing.' Gagarin ejected from the capsule at 7,000 meters altitude and parachuted safely onto a collective farm near the Volga River, instantly becoming an international hero.",
    careerSummary:
      "Soviet Air Force fighter pilot, world's first human in outer space aboard Vostok 1, Hero of the Soviet Union, and international goodwill ambassador.",
    achievements: [
      "First human being to travel into outer space and complete an orbital flight around Earth (April 12, 1961).",
      "Awarded the Soviet Union's highest distinction: Hero of the Soviet Union and Order of Lenin.",
      "Tested and verified human physiological and cognitive functionality in microgravity and high launch g-forces.",
      "His historic launch date, April 12, is officially celebrated internationally as the International Day of Human Space Flight (Yuri's Night)."
    ],
    interestingFacts: [
      "Before boarding Vostok 1, Gagarin took off his boots to enter the capsule with clean socks, displaying immense respect for the spacecraft that deeply impressed Chief Designer Sergei Korolev.",
      "The first people who met him upon landing in a field near the Volga were a local forester's wife and her granddaughter, who were startled by his bright orange flight suit and white helmet.",
      "Vostok 1 was entirely automated because Soviet physicians did not yet know how zero gravity would affect human vision, consciousness, and psychomotor control.",
      "His smiling face and warm modesty charmed crowds across over 30 countries during his worldwide goodwill tour in the early 1960s."
    ],
    missions: [
      {
        name: "Vostok 1",
        role: "Solo Pilot",
        year: 1961,
        description: "First human orbital spaceflight. Completed one full orbit around Earth in 108 minutes, establishing the era of human space exploration.",
        craftOrStation: "Vostok 3KA Spacecraft"
      }
    ],
    sourceReferences: [
      "Roscosmos Historical Archive — Vostok 1 Flight Documentation",
      "United Nations General Assembly Resolution 65/271 — International Day of Human Space Flight",
      "Russian Academy of Sciences — Yuri Gagarin Biographical Records"
    ]
  },
  {
    id: "valentina-tereshkova",
    slug: "valentina-tereshkova",
    name: "Valentina Tereshkova",
    alternateName: "Valentina Vladimirovna Tereshkova",
    nationality: "Soviet / Russian",
    agency: "Soviet Space Program",
    agencyCategory: "Soviet / Roscosmos",
    status: "Historical",
    title: "Cosmonaut",
    birthDate: "March 6, 1937",
    deathDate: null,
    role: "Cosmonaut / Textile Worker / Parachutist",
    selectionYear: 1962,
    spaceflightCount: 1,
    spacewalkCount: 0,
    totalTimeInSpace: "2 days, 22 hours, 50 minutes",
    portraitPath: "/images/astronauts/valentina-tereshkova.svg",
    artStyle: "vostok-seagull",
    biography:
      "Valentina Vladimirovna Tereshkova is a Russian engineer, politician, and former Soviet cosmonaut who made history as the first woman to fly in space aboard Vostok 6 on June 16, 1963. Born in the Yaroslavl region of western Russia, her father was a collective farm tractor driver killed in the Winter War, and her mother worked in a textile mill. Tereshkova went to work at a local tire and textile plant while continuing her education by correspondence. Passionate about skydiving, she joined the Yaroslavl Air Sports Club, completing 126 civilian parachute jumps.\n\nIn 1962, when Soviet Premier Nikita Khrushchev and Chief Designer Sergei Korolev sought a female cosmonaut group to demonstrate gender parity in spaceflight, Tereshkova was selected from more than 400 candidates largely due to her parachuting expertise—a vital skill since Vostok cosmonauts ejected at 20,000 feet. On June 16, 1963, using the callsign 'Chaika' ('Seagull'), she launched solo aboard Vostok 6. She spent almost three days in orbit, logging 48 complete revolutions around Earth—surpassing the cumulative flight time of all American Mercury astronauts combined at the time. To this day, Tereshkova remains the only woman in human history to have flown an entirely solo space mission.",
    careerSummary:
      "First woman in space, sole female pilot of a solo orbital mission, Soviet Air Force Major General, and prominent Russian parliamentarian.",
    achievements: [
      "First woman in human history to fly into space and orbit the Earth (June 16–19, 1963).",
      "Completed 48 Earth orbits in 70.8 hours, exceeding the flight time of all previous American astronauts combined.",
      "Remains the only woman ever to have completed an entirely solo orbital spaceflight.",
      "Awarded Hero of the Soviet Union, Order of Lenin, and the United Nations Gold Medal of Peace."
    ],
    interestingFacts: [
      "Kept her cosmonaut selection and launch a complete secret from her mother until the mission was announced live on national Soviet radio.",
      "Noticed an error in the spacecraft's automated control program that would have sent her into a higher orbit rather than descending; she reported it to Korolev, and corrective orbital retrofire parameters were uploaded.",
      "The crater Tereshkova on the far side of the Moon is named in her honor.",
      "Carried the callsign 'Chaika' (Seagull), which inspired millions of young women across the globe to pursue careers in science and aviation."
    ],
    missions: [
      {
        name: "Vostok 6",
        role: "Solo Pilot",
        year: 1963,
        description: "First spaceflight by a woman. Flew in orbital proximity with Vostok 5 (flown by Valery Bykovsky), gathering biomedical data on female physiology in microgravity.",
        craftOrStation: "Vostok 3KA Spacecraft"
      }
    ],
    sourceReferences: [
      "Roscosmos Space History Records — Vostok 6 Mission Archive",
      "European Space Agency (ESA) Historical Feature: 60 Years of Women in Space",
      "Russian Academy of Cosmonautics — Valentina Tereshkova Flight Manifest"
    ]
  },
  {
    id: "kalpana-chawla",
    slug: "kalpana-chawla",
    name: "Kalpana Chawla",
    alternateName: "Dr. Kalpana Chawla",
    nationality: "Indian-American",
    agency: "NASA",
    agencyCategory: "NASA",
    status: "Deceased",
    title: "Astronaut",
    birthDate: "March 17, 1962",
    deathDate: "February 1, 2003",
    role: "Mission Specialist / Flight Engineer / Aerospace Engineer",
    selectionYear: 1994,
    spaceflightCount: 2,
    spacewalkCount: 0,
    totalTimeInSpace: "30 days, 14 hours, 54 minutes",
    portraitPath: "/images/astronauts/kalpana-chawla.svg",
    artStyle: "shuttle-specialist",
    biography:
      "Dr. Kalpana Chawla was an Indian-born American astronaut, aerospace engineer, and certified commercial flight instructor who was the first woman of Indian origin to fly in space. Born in Karnal, Haryana, India, she was fascinated by airplanes from childhood, watching planes fly overhead with her father. Defying cultural expectations, she earned a Bachelor of Science degree in Aeronautical Engineering from Punjab Engineering College in Chandigarh. She moved to the United States in 1982, obtaining a Master's degree in Aerospace Engineering from the University of Texas at Arlington, followed by a Ph.D. in Aerospace Engineering from the University of Colorado Boulder in 1988, specializing in computational fluid dynamics (CFD).\n\nAfter conducting cutting-edge CFD research at NASA Ames Research Center and Overset Methods, Chawla was selected into NASA Astronaut Group 15 ('The Flying Escargot') in December 1994. Her first spaceflight was STS-87 aboard Space Shuttle Columbia in November 1997, where she served as prime robotic arm operator, deploying the Spartan solar research satellite. In January 2003, she returned to space aboard Columbia on STS-107, an intensive 16-day microgravity science mission conducting 80 experiments. Tragically, during atmospheric reentry on February 1, 2003, Columbia disintegrated due to wing thermal protection damage incurred during launch. Chawla and her six crewmates gave their lives in the pursuit of scientific knowledge. Her spirit and perseverance remain an indelible inspiration to millions of students worldwide.",
    careerSummary:
      "First woman of Indian origin in space, NASA CFD researcher, Space Shuttle robotic arm operator, and flight engineer on STS-87 and STS-107.",
    achievements: [
      "First Indian-born woman to fly in space (STS-87, November 1997).",
      "Conducted over 80 dedicated microgravity science experiments in physics, biology, and Earth observation aboard STS-107.",
      "Posthumously awarded the Congressional Space Medal of Honor, NASA Space Flight Medal, and NASA Distinguished Service Medal.",
      "Honored by ISRO naming their first dedicated meteorological satellite METSAT-1 as 'Kalpana-1'.",
      "Multiple planetoids, university aerospace halls, and lunar hills (Chawla Hill) bear her name."
    ],
    interestingFacts: [
      "Held commercial pilot certificates for single and multi-engine airplanes, seaplanes, and gliders, as well as an instrument rating.",
      "Loved classical Indian vocal music, bird watching, poetry, and hiking in the Rocky Mountains.",
      "Personally paid for two underprivileged Indian engineering students from Punjab Engineering College to visit NASA every year.",
      "On her first flight, as she looked at Earth from Columbia, she remarked: 'When you look at the stars and the galaxy, you feel that you are not just from any particular piece of land, but from the solar system.'"
    ],
    missions: [
      {
        name: "STS-87 Columbia",
        role: "Mission Specialist & Robotic Arm Operator",
        year: 1997,
        description: "First flight. Operated the 50-foot Remote Manipulator System (Canadarm) to deploy and retrieve Spartan 201 solar science satellite and conducted EVA support operations.",
        craftOrStation: "Space Shuttle Columbia (OV-102)"
      },
      {
        name: "STS-107 Columbia",
        role: "Flight Engineer & Mission Specialist",
        year: 2003,
        description: "Dedicated science mission. Managed around-the-clock experiments in SPACEHAB module studying fluid dynamics, combustion, and cell biology.",
        craftOrStation: "Space Shuttle Columbia (OV-102)"
      }
    ],
    sourceReferences: [
      "NASA Johnson Space Center Biographical Data — Kalpana Chawla, Ph.D.",
      "Columbia Accident Investigation Board (CAIB) Memorial Volume",
      "ISRO Special Bulletin — Kalpana-1 Satellite Dedication"
    ]
  },
  {
    id: "sunita-williams",
    slug: "sunita-williams",
    name: "Sunita Williams",
    alternateName: "Sunita Lyn Williams",
    nationality: "American",
    agency: "NASA",
    agencyCategory: "NASA",
    status: "Active",
    title: "Astronaut",
    birthDate: "September 19, 1965",
    deathDate: null,
    role: "Commander / U.S. Navy Captain / Experimental Test Pilot",
    selectionYear: 1998,
    spaceflightCount: 3,
    spacewalkCount: 8,
    totalSpacewalkTime: "50 hours, 40 minutes",
    totalTimeInSpace: "320+ days (cumulative through Expeditions 14/15, 32/33, and 71/72)",
    portraitPath: "/images/astronauts/sunita-williams.svg",
    artStyle: "iss-commander",
    biography:
      "Sunita Lyn Williams is an American astronaut, naval officer, and experimental test pilot who has commanded the International Space Station twice and ranks among the most experienced human spacefarers in history. Born in Euclid, Ohio, of Indian and Slovenian descent, Williams earned a Bachelor of Science degree in Physical Science from the United States Naval Academy in 1987 and a Master of Science in Engineering Management from the Florida Institute of Technology. Commissioned into the U.S. Navy, she qualified as a helicopter combat test pilot, logging over 3,000 flight hours across more than 30 aircraft types and deploying in relief operations.\n\nSelected into NASA Astronaut Group 17 in 1998, Williams flew her first long-duration mission on STS-116 in December 2006, joining Expedition 14 and 15 aboard the International Space Station. During that stay, she made four spacewalks and ran the Boston Marathon on the station's COLBERT treadmill—the first person to run a marathon in orbit. In 2012, she launched aboard Soyuz TMA-05M, becoming Commander of Expedition 33. In June 2024, Williams launched as pilot on the inaugural crewed Boeing Starliner flight (CFT) to the ISS, later transitioning to the Expedition 71/72 crew and stepping into the role of ISS Commander. With 8 spacewalks and over 50 hours of total EVA time, Williams stands as a global trailblazer of microgravity operations.",
    careerSummary:
      "U.S. Navy Captain, two-time International Space Station Commander, record-holding spacewalker, and Boeing Crew Flight Test pilot.",
    achievements: [
      "Former world record holder for most spacewalks (7, later 8) and total EVA time by a woman (50+ hours).",
      "First person in human history to run an official marathon in space (2007 Boston Marathon in 4h 24m on the ISS treadmill).",
      "Completed a triathlon in orbit in 2012, using the station's exercise bike, treadmill, and resistance harness.",
      "Served twice as Commander of the International Space Station (Expedition 33 and Expedition 72).",
      "Recipient of the Legion of Merit, Defense Superior Service Medal, and NASA Distinguished Service Medal."
    ],
    interestingFacts: [
      "Carried a copy of the Bhagavad Gita, Upanishads, and samosas to the International Space Station to celebrate her cultural heritage.",
      "Her callsign in the Navy was 'Suni'.",
      "During Expedition 33, she repaired a critical electrical switching unit on the ISS exterior using an improvised tool crafted from an everyday toothbrush.",
      "Was selected as one of the elite commercial crew astronauts to pioneer the next generation of American human spacecraft."
    ],
    missions: [
      {
        name: "STS-116 / Expedition 14 & 15",
        role: "Flight Engineer",
        year: 2006,
        missionSlug: "international-space-station",
        description: "Long-duration ISS flight. Performed four spacewalks totaling 29 hours and 17 minutes, configuring the station's permanent electrical grid.",
        craftOrStation: "Space Shuttle Discovery / ISS"
      },
      {
        name: "Soyuz TMA-05M / Expedition 32 & 33",
        role: "Flight Engineer & ISS Commander",
        year: 2012,
        missionSlug: "international-space-station",
        description: "127 days aboard the orbital complex. Commanded Expedition 33 and executed three emergency spacewalks to isolate ammonia coolant leaks.",
        craftOrStation: "Soyuz TMA-05M / ISS"
      },
      {
        name: "Boeing CFT / Expedition 71 & 72",
        role: "Pilot & ISS Commander",
        year: 2024,
        missionSlug: "international-space-station",
        description: "Inaugural crewed test flight to ISS; integrated into station long-duration expedition crew, serving as Expedition 72 Commander.",
        craftOrStation: "Boeing Starliner Calypso / ISS"
      }
    ],
    sourceReferences: [
      "NASA Astronaut Biography — Sunita L. Williams",
      "International Space Station Flight Log & EVA Records",
      "U.S. Naval Academy Alumni Hall of Fame"
    ]
  },
  {
    id: "rakesh-sharma",
    slug: "rakesh-sharma",
    name: "Rakesh Sharma",
    alternateName: "Wing Commander Rakesh Sharma, AC",
    nationality: "Indian",
    agency: "ISRO / Soviet Interkosmos",
    agencyCategory: "ISRO",
    status: "Historical",
    title: "Cosmonaut",
    birthDate: "January 13, 1949",
    deathDate: null,
    role: "Cosmonaut-Researcher / Wing Commander, Indian Air Force",
    selectionYear: 1982,
    spaceflightCount: 1,
    spacewalkCount: 0,
    totalTimeInSpace: "7 days, 21 hours, 40 minutes",
    portraitPath: "/images/astronauts/rakesh-sharma.svg",
    artStyle: "salyut-cosmonaut",
    biography:
      "Wing Commander Rakesh Sharma is an Indian Air Force test pilot and cosmonaut who became the first Indian citizen to fly in outer space on April 3, 1984. Born in Patiala, Punjab, Sharma was educated at Nizam College in Hyderabad and joined the 35th course of the National Defence Academy (NDA) in Pune. Commissioned into the Indian Air Force as a fighter pilot in 1970, he flew 21 combat missions during the 1971 Indo-Pakistani War in a supersonic Mikoyan-Gurevich MiG-21 and later became an experimental test pilot at Aircraft and Systems Testing Establishment (ASTE) in Bangalore.\n\nIn September 1982, through a joint space agreement between the Indian Space Research Organisation (ISRO) and the Soviet space agency Interkosmos, Sharma was selected alongside Ravish Malhotra from hundreds of IAF fighter pilots for cosmonaut training at Star City near Moscow. On April 3, 1984, he launched aboard Soyuz T-11 alongside Soviet commander Yuri Malyshev and flight engineer Gennadi Strekalov. The crew docked with the orbiting Salyut 7 space station. During his eight-day mission, Sharma conducted biomedical research—including zero-gravity yoga postures to combat space motion sickness—and extensive multispectral photography of the Indian subcontinent. In a famous televised conference with Prime Minister Indira Gandhi, when asked how India looked from space, Sharma responded with the immortal words of poet Muhammad Iqbal: 'Saare jahan se achha' ('Better than the whole world').",
    careerSummary:
      "First Indian citizen in space, Indian Air Force combat and test pilot, Hero of the Soviet Union, and Ashoka Chakra recipient.",
    achievements: [
      "First Indian citizen to enter space and orbit Earth (April 3–11, 1984).",
      "Awarded the Hero of the Soviet Union—the first and only Indian citizen to receive the highest Soviet military decoration.",
      "Conferred the Ashoka Chakra—India's highest peacetime military decoration for conspicuous bravery and valor.",
      "Pioneered microgravity biomedical yoga experiments (pranayama and asanas in space suit harnesses).",
      "Completed 43 orbits of Earth, mapping natural resources, forestry, and terrain across India."
    ],
    interestingFacts: [
      "Uttered the immortal phrase 'Saare jahan se achha' during a live television broadcast with Prime Minister Indira Gandhi.",
      "Practiced zero-gravity yoga aboard Salyut 7 to test whether classical yoga postures could prevent the muscle atrophy and vestibular disorientation of spaceflight.",
      "Survived an ejection from a burning jet fighter during his test pilot career prior to going to space.",
      "Served on ISRO's National Advisory Committee for India's indigenous Gaganyaan human spaceflight program."
    ],
    missions: [
      {
        name: "Soyuz T-11 / Salyut 7",
        role: "Cosmonaut-Researcher",
        year: 1984,
        description: "Indo-Soviet joint mission. Docked with Salyut 7 space station; performed extensive photographic reconnaissance of India and microgravity life science studies.",
        craftOrStation: "Soyuz T-11 / Salyut 7 Orbital Station"
      }
    ],
    sourceReferences: [
      "ISRO Historical Archives — Indo-Soviet Joint Manned Space Mission 1984",
      "Indian Air Force Historical Flight Register — Wg Cdr Rakesh Sharma",
      "Gagarin Cosmonaut Training Center (TsPK) Archives — Star City"
    ]
  },
  {
    id: "sally-ride",
    slug: "sally-ride",
    name: "Sally Ride",
    alternateName: "Dr. Sally Kristen Ride",
    nationality: "American",
    agency: "NASA",
    agencyCategory: "NASA",
    status: "Deceased",
    title: "Astronaut",
    birthDate: "May 26, 1951",
    deathDate: "July 23, 2012",
    role: "Mission Specialist / Physicist / Educator",
    selectionYear: 1978,
    spaceflightCount: 2,
    spacewalkCount: 0,
    totalTimeInSpace: "14 days, 7 hours, 46 minutes",
    portraitPath: "/images/astronauts/sally-ride.svg",
    artStyle: "challenger-pioneer",
    biography:
      "Dr. Sally Kristen Ride was an American physicist, astronaut, and science education advocate who made history on June 18, 1983, when she launched aboard Space Shuttle Challenger (STS-7), becoming the first American woman in space. Born in Los Angeles, California, Ride was a nationally ranked junior tennis player before dedicating herself to science. She earned double bachelor's degrees in physics and English, a master's degree, and a Ph.D. in Physics from Stanford University, researching free-electron lasers and interstellar matter.\n\nIn 1978, Ride answered a student newspaper ad seeking NASA astronauts and was selected among 8,000 applicants into NASA Astronaut Group 8 ('Thirty-Five New Guys'), NASA's first class to include women. On STS-7, at age 32, she served as Mission Specialist, using the shuttle's robotic Canadarm to deploy and retrieve satellites, and operated the first Shuttle pallet satellite. In October 1984, she flew again on STS-41-G. Ride is the only person to have served on both presidential commissions investigating the Challenger disaster (Rogers Commission) and the Columbia disaster. Following NASA, she served as professor of physics at UC San Diego and founded Sally Ride Science to encourage young women and minorities to pursue careers in STEM.",
    careerSummary:
      "First American woman in space, Stanford astrophysicist, dual presidential accident commission member, and STEM education pioneer.",
    achievements: [
      "First American woman to fly in space (STS-7, June 18, 1983).",
      "At age 32, was the youngest American astronaut to travel into space at the time of her launch.",
      "First woman to operate the Space Shuttle's 50-foot robotic arm in orbit.",
      "Only person appointed to both independent presidential investigative commissions for the Space Shuttle disasters (Challenger and Columbia).",
      "Posthumously awarded the Presidential Medal of Freedom by President Barack Obama in 2013."
    ],
    interestingFacts: [
      "Was once encouraged by tennis legend Billie Jean King to turn professional in tennis before choosing theoretical physics instead.",
      "Faced sexist questions from the media prior to launch ('Do you weep when you get frustrated?'), which she deflected with calm humor and scientific authority.",
      "Co-authored seven children's science books explaining the solar system, weather, and spaceflight.",
      "A quarter-dollar coin featuring Sally Ride was minted in 2022 as part of the American Women Quarters Program."
    ],
    missions: [
      {
        name: "STS-7 Challenger",
        role: "Mission Specialist & Robotic Arm Operator",
        year: 1983,
        description: "Historic first flight of an American woman in space. Deployed communications satellites Anik C2 and Palapa B1, and conducted robotic arm tests.",
        craftOrStation: "Space Shuttle Challenger (OV-099)"
      },
      {
        name: "STS-41-G Challenger",
        role: "Mission Specialist",
        year: 1984,
        description: "First seven-person space crew and first spaceflight with two women aboard (with Kathryn Sullivan). Deployed Earth Radiation Budget Satellite.",
        craftOrStation: "Space Shuttle Challenger (OV-099)"
      }
    ],
    sourceReferences: [
      "NASA Biographical Data — Sally K. Ride, Ph.D.",
      "Stanford University Archives — Sally Ride Papers",
      "Smithsonian National Air and Space Museum — Sally K. Ride Collection"
    ]
  },
  {
    id: "chris-hadfield",
    slug: "chris-hadfield",
    name: "Chris Hadfield",
    alternateName: "Colonel Chris Austin Hadfield, OC, OOnt, MSC, CD",
    nationality: "Canadian",
    agency: "Canadian Space Agency (CSA) / NASA",
    agencyCategory: "CSA",
    status: "Historical",
    title: "Astronaut",
    birthDate: "August 29, 1959",
    deathDate: null,
    role: "Commander / RCAF Fighter Pilot / Test Pilot",
    selectionYear: 1992,
    spaceflightCount: 3,
    spacewalkCount: 2,
    totalSpacewalkTime: "14 hours, 50 minutes",
    totalTimeInSpace: "165 days, 16 hours, 21 minutes",
    portraitPath: "/images/astronauts/chris-hadfield.svg",
    artStyle: "iss-csa-commander",
    biography:
      "Colonel Chris Austin Hadfield is a Canadian retired fighter pilot, test pilot, author, and astronaut who became the first Canadian to walk in space and the first Canadian to command the International Space Station. Raised on a corn farm in southern Ontario, Hadfield was inspired at age nine watching the Apollo 11 moon landing. He joined the Canadian Armed Forces, graduating from the Royal Military College in Kingston. Flying CF-18 Hornets for NORAD, he intercepted Soviet bombers during the Cold War before graduating from the prestigious U.S. Air Force Test Pilot School at Edwards Air Force Base.\n\nIn 1992, Hadfield was selected as one of four new Canadian astronauts from over 5,300 applicants. On STS-74 aboard Space Shuttle Atlantis in 1995, he operated the Canadarm to attach a five-ton Russian docking module to the Mir space station—becoming the only Canadian to board Mir. On STS-100 in 2001, he made history by performing two spacewalks to install Canadarm2 on the ISS. In December 2012, Hadfield launched aboard Soyuz TMA-07M for a five-month stay on the ISS, serving as Commander of Expedition 35. During his tenure, his charismatic social media updates, educational demonstrations, and viral recording of David Bowie's 'Space Oddity' engaged hundreds of millions around the globe in orbital science.",
    careerSummary:
      "First Canadian spacewalker, first Canadian ISS Commander, RCAF fighter pilot, best-selling author, and international science communicator.",
    achievements: [
      "First Canadian astronaut to perform an extravehicular activity (EVA) spacewalk (STS-100, April 2001).",
      "First Canadian to serve as Commander of the International Space Station (Expedition 35, 2013).",
      "Only Canadian astronaut to have boarded the Russian space station Mir.",
      "Installed the massive Canadarm2 robotic manipulator on the International Space Station.",
      "Officer of the Order of Canada and recipient of the NASA Exceptional Service Medal."
    ],
    interestingFacts: [
      "His zero-gravity acoustic music video of David Bowie's 'Space Oddity', recorded in the ISS Cupola, became a global cultural sensation with over 50 million views.",
      "During his first spacewalk in 2001, an irritant from his helmet's anti-fog visor solution caused severe tearing and blinded him in both eyes; he vented his suit to clear the contaminant and completed the mission calmly.",
      "Has authored several international bestselling books, including 'An Astronaut's Guide to Life on Earth'.",
      "Once flew an airplane with one wing on fire during an air race as a teenager and landed it safely."
    ],
    missions: [
      {
        name: "STS-74 Atlantis",
        role: "Mission Specialist & Robotic Arm Operator",
        year: 1995,
        description: "Second Shuttle-Mir docking. Installed the 15-foot Russian Docking Module on Mir using the robotic Canadarm.",
        craftOrStation: "Space Shuttle Atlantis / Mir"
      },
      {
        name: "STS-100 Endeavour",
        role: "Mission Specialist",
        year: 2001,
        missionSlug: "international-space-station",
        description: "Delivered and installed Canadarm2 (SSRMS) on the ISS. Conducted two EVAs totaling 14 hours and 50 minutes.",
        craftOrStation: "Space Shuttle Endeavour / ISS"
      },
      {
        name: "Expedition 34 & 35",
        role: "Flight Engineer & ISS Commander",
        year: 2012,
        missionSlug: "international-space-station",
        description: "146-day long-duration mission on the ISS. Served as Expedition 35 Commander, overseeing hundreds of scientific experiments and international public outreach.",
        craftOrStation: "Soyuz TMA-07M / ISS"
      }
    ],
    sourceReferences: [
      "Canadian Space Agency (CSA) — Chris Hadfield Biography",
      "Royal Canadian Air Force Biographical Files — Col Chris Hadfield",
      "NASA Johnson Space Center — Expedition 35 Mission Summary"
    ]
  },
  {
    id: "peggy-whitson",
    slug: "peggy-whitson",
    name: "Peggy Whitson",
    alternateName: "Dr. Peggy Annette Whitson",
    nationality: "American",
    agency: "NASA / Axiom Space",
    agencyCategory: "Commercial",
    status: "Active",
    title: "Astronaut",
    birthDate: "February 9, 1960",
    deathDate: null,
    role: "Commander / Biochemist / Chief Astronaut",
    selectionYear: 1996,
    spaceflightCount: 4,
    spacewalkCount: 10,
    totalSpacewalkTime: "60 hours, 21 minutes",
    totalTimeInSpace: "675+ days (record for any American astronaut and any woman worldwide)",
    portraitPath: "/images/astronauts/peggy-whitson.svg",
    artStyle: "axiom-commander",
    biography:
      "Dr. Peggy Annette Whitson is an American biochemist, retired NASA astronaut, and commercial astronaut commander who holds the absolute record for the most cumulative time in space of any NASA astronaut and any woman in human history—exceeding 675 days in orbit. Born on a farm in Mount Ayr, Iowa, Whitson decided she wanted to be an astronaut after watching the Apollo moon landings on television. She earned a Bachelor of Science in Biology and Chemistry from Iowa Wesleyan College and a Ph.D. in Biochemistry from Rice University in 1985, conducting postdoctoral research in cell biology at NASA Johnson Space Center.\n\nSelected into NASA Astronaut Group 16 in 1996, Whitson flew her first long-duration mission on Expedition 5 in 2002. In 2007, she made history as the first female Commander of the International Space Station on Expedition 16. In 2009, she was named Chief of the Astronaut Office—the first woman and first non-pilot to hold NASA's top operational position. During Expedition 50/51/52 in 2016–2017, she commanded the ISS for a second time. In May 2023, she commanded the private Axiom Mission 2 (Ax-2) aboard SpaceX Crew Dragon Freedom, cementing her status as the world's most accomplished woman in human spaceflight.",
    careerSummary:
      "America's most experienced spacefarer, world record holder for female cumulative time in space (675+ days), two-time ISS Commander, and Chief of the NASA Astronaut Office.",
    achievements: [
      "Holds the record for the most cumulative days in space of any American astronaut and any woman globally (675+ days).",
      "First woman to command the International Space Station (Expedition 16, 2007) and first woman to command it twice (Expedition 51, 2017).",
      "Most spacewalks (10) and most cumulative EVA time (60 hours, 21 minutes) of any woman in human history.",
      "First non-military pilot and first woman appointed Chief of the NASA Astronaut Office (2009–2012).",
      "Named one of Time Magazine's 100 Most Influential People in the World in 2018."
    ],
    interestingFacts: [
      "Grew up detasseling corn and selling chickens to fund her private pilot training as a student in rural Iowa.",
      "Celebrated her 57th birthday in orbit aboard the ISS, becoming the oldest woman to fly in space at that time.",
      "Nicknamed 'Space Ninja' by fellow astronauts for her incredible work efficiency and boundless stamina aboard the orbital laboratory.",
      "Commanded Axiom-2 in 2023, becoming the first woman to command a private commercial space mission."
    ],
    missions: [
      {
        name: "Expedition 5",
        role: "Flight Engineer & NASA ISS Science Officer",
        year: 2002,
        missionSlug: "international-space-station",
        description: "184 days on orbit. Named first NASA ISS Science Officer; executed 21 microgravity investigations and one 4.5-hour spacewalk.",
        craftOrStation: "Space Shuttle Endeavour / ISS / STS-111"
      },
      {
        name: "Expedition 16",
        role: "ISS Commander",
        year: 2007,
        missionSlug: "international-space-station",
        description: "191 days. First woman to command the International Space Station; oversaw installation of the Harmony module and Columbus laboratory.",
        craftOrStation: "Soyuz TMA-11 / ISS"
      },
      {
        name: "Expedition 50, 51 & 52",
        role: "Flight Engineer & ISS Commander",
        year: 2016,
        missionSlug: "international-space-station",
        description: "289 days. Commanded Expedition 51; conducted four spacewalks and surpassed Jeff Williams' US cumulative spaceflight record.",
        craftOrStation: "Soyuz MS-03 / ISS"
      },
      {
        name: "Axiom Mission 2 (Ax-2)",
        role: "Mission Commander",
        year: 2023,
        missionSlug: "international-space-station",
        description: "Commercial mission to ISS. Commanded SpaceX Crew Dragon Freedom and conducted over 20 microgravity research payloads.",
        craftOrStation: "SpaceX Crew Dragon Freedom / ISS"
      }
    ],
    sourceReferences: [
      "NASA Johnson Space Center Astronaut Biography — Peggy A. Whitson, Ph.D.",
      "Axiom Space — Ax-2 Commander Profile",
      "Guinness World Records — Most Cumulative Time in Space by a Woman"
    ]
  }
];

export function getAllAstronauts(): AstronautData[] {
  return ASTRONAUTS_DATA;
}

export function getAstronautBySlug(slug: string): AstronautData | undefined {
  return ASTRONAUTS_DATA.find((a) => a.slug === slug || a.id === slug);
}
