/**
 * Portfolio Data Configuration for Rahul Yadav
 * Professional Full Stack Developer Portfolio
 * Accurate project specifications, engineering competencies, and verified metadata.
 */

export interface SkillItem {
  name: string;
  level?: "Core" | "Advanced" | "Proficient";
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectAudioConfig {
  src: string;
  title: string;
  description?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  displayOrder?: number;
  shortDescription: string;
  fullDescription: string;
  problemSolved: string;
  category: "Full Stack" | "Frontend" | "AI & Integration" | "Web App";
  technologies: string[];
  features: string[];
  architecture?: string[];
  implementationHighlights: string[];
  challengesAndSolutions: ProjectChallenge[];
  relatedProjectSlugs: string[];
  liveUrl?: string;
  githubUrl?: string;
  isInternalRoute?: boolean;
  featured: boolean;
  imagePath: string;
  imageAlt: string;
  accentColor: "cyan" | "purple" | "indigo" | "emerald";
  audioTrack?: ProjectAudioConfig;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
  workAreas: string[];
  projectsMentioned: string[];
  technologies: string[];
}

export interface EducationItem {
  institution: string;
  fieldOfStudy: string;
  degree: string;
  description: string;
}

export interface PortfolioData {
  developer: {
    name: string;
    role: string;
    specialization: string;
    heroHeadline: string;
    heroDescription: string;
    aboutBio: string[];
    highlights: {
      title: string;
      description: string;
    }[];
  };
  skills: {
    frontend: SkillCategory;
    backend: SkillCategory;
    database: SkillCategory;
    tools: SkillCategory;
  };
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  contact: {
    name?: string;
    email?: string;
    phone: string;
    phoneRaw: string;
    whatsappUrl: string;
    emailPlaceholder?: string;
    githubPlaceholder: string;
    linkedinPlaceholder: string;
    ctaMessage: string;
  };
}

export const PORTFOLIO_DATA: PortfolioData = {
  developer: {
    name: "Rahul Yadav",
    role: "Full Stack Developer",
    specialization:
      "React, Next.js, JavaScript, TypeScript, HTML/CSS, REST APIs, Node.js, and relational databases.",
    heroHeadline: "Building Modern Digital Experiences",
    heroDescription:
      "A developer portfolio showcasing modern full-stack web applications, component-driven responsive interfaces, production REST APIs, and database architecture.",
    aboutBio: [
      "I am a Full Stack Developer focused on building clean, performant, and user-centric web applications. My core engineering expertise spans modern frontend frameworks, responsive UI architecture, and robust REST API integrations.",
      "With hands-on experience across React, Next.js, JavaScript, TypeScript, HTML/CSS, Node.js, and MySQL with Prisma, I architect end-to-end solutions—from accessible, fluid user interfaces to structured relational databases and validated REST endpoints.",
      "My portfolio highlights full-stack and frontend applications including WorkComposer, Space Explorer, HeyGen Video AI Tools, Butterfly World, Notes App, Notepad App, and Sahayak AI, alongside commercial contributions at Geecon Systems.",
    ],
    highlights: [
      {
        title: "Frontend Development",
        description:
          "Engineering responsive, accessible, and high-performance interfaces using modern standards, HTML/CSS, TypeScript, and component-driven architecture.",
      },
      {
        title: "React & Next.js",
        description:
          "Building scalable applications utilizing Next.js App Router, React Server Components, server actions, and advanced state management.",
      },
      {
        title: "Backend API Integration",
        description:
          "Designing secure REST APIs, parameter validation with Zod, and third-party integrations with clean error resilience and pagination.",
      },
      {
        title: "Responsive UI Development",
        description:
          "Crafting pixel-perfect layouts optimized for mobile (375px), tablet (768px), and desktop (1440px) viewports with fluid typography and Tailwind CSS.",
      },
      {
        title: "Database Integration",
        description:
          "Structuring relational database schemas with MySQL, PostgreSQL, and Prisma ORM with type-safe queries and data migrations.",
      },
      {
        title: "Continuous Learning",
        description:
          "Exploring cutting-edge technologies including AI agents, video generation tooling, and modern developer tooling ecosystems.",
      },
    ],
  },

  skills: {
    frontend: {
      title: "Frontend Development",
      description:
        "Building dynamic, responsive, and accessible user interfaces with modern web standards.",
      skills: [
        { name: "HTML5", level: "Core" },
        { name: "CSS3", level: "Core" },
        { name: "JavaScript (ES6+)", level: "Core" },
        { name: "TypeScript", level: "Core" },
        { name: "React", level: "Core" },
        { name: "Next.js", level: "Core" },
        { name: "Tailwind CSS", level: "Core" },
      ],
    },
    backend: {
      title: "Backend Development",
      description:
        "Developing robust servers, RESTful APIs, and integration pipelines.",
      skills: [
        { name: "Node.js", level: "Core" },
        { name: "Express.js", level: "Proficient" },
      ],
    },
    database: {
      title: "Database & ORM",
      description:
        "Designing relational data models and performing optimized data operations.",
      skills: [
        { name: "MySQL", level: "Core" },
        { name: "PostgreSQL", level: "Proficient" },
        { name: "Prisma ORM", level: "Core" },
      ],
    },
    tools: {
      title: "Tools & Workflow",
      description:
        "Utilizing industry-standard version control and developer productivity tooling.",
      skills: [
        { name: "Git", level: "Core" },
        { name: "GitHub", level: "Core" },
        { name: "VS Code", level: "Core" },
        { name: "Postman", level: "Proficient" },
      ],
    },
  },

  projects: [
    {
      id: "workcomposer",
      slug: "workcomposer",
      title: "WorkComposer",
      displayOrder: 1,
      shortDescription:
        "WorkComposer is a modern web application focused on organizing work and improving productivity through an intuitive interface.",
      fullDescription:
        "WorkComposer is a live, full-stack web application designed to help organize work and streamline daily productivity through a structured, intuitive interface. Deployed at workcomposer.mydevsystems.com, it brings tasks and workflows together in a focused workspace built for clarity and ease of use.",
      problemSolved:
        "Scattered tasks and workflows slow down everyday focus. WorkComposer provides a centralized, structured interface that simplifies organizing daily work and tracking progress in one place.",
      category: "Full Stack",
      technologies: [
        "Full Stack",
        "Web Application",
        "Responsive UI",
        "Workflow Productivity",
      ],
      features: [
        "Structured workspace for organizing daily work and tasks through an intuitive interface",
        "Clean, distraction-free layout focused on day-to-day productivity",
        "Live deployed web application accessible via browser",
      ],
      architecture: [
        "Modern full-stack web application architecture deployed at workcomposer.mydevsystems.com",
        "Clean, structured frontend interface designed for clarity and responsive usability",
      ],
      implementationHighlights: [
        "Deployed live and accessible online at https://workcomposer.mydevsystems.com/",
        "Focused on straightforward navigation and minimal friction for organizing work",
      ],
      challengesAndSolutions: [],
      relatedProjectSlugs: ["space-explorer", "notes-app", "notepad-app"],
      liveUrl: "https://workcomposer.mydevsystems.com/",
      githubUrl: undefined,
      isInternalRoute: false,
      featured: true,
      imagePath: "/images/projects/workcomposer.svg",
      imageAlt: "WorkComposer Modern Web Application Visual Concept Preview",
      accentColor: "indigo",
      audioTrack: {
        src: "/audio/workcomposer-ambient.wav",
        title: "Productivity Flow Ambient",
        description: "Focus ambient lo-fi soundscape for task composition.",
      },
    },
    {
      id: "space-explorer",
      slug: "space-explorer",
      title: "Space Explorer",
      displayOrder: 2,
      shortDescription:
        "Full-stack astronomical platform featuring interactive planetary catalogs, galaxy explorers, historic mission timelines, astronaut directories, and production REST APIs.",
      fullDescription:
        "Space Explorer is a comprehensive full-stack astronomical application engineered with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and MySQL via Prisma ORM 7. It delivers high-performance deep-space educational catalogs, detailed planetary metrics, mission expedition archives, and robust REST APIs with strict parameter whitelisting, bounded pagination, and standardized JSON envelopes.",
      problemSolved:
        "Fragmented open astronomical data is often difficult for enthusiasts and students to explore seamlessly. Space Explorer unifies planets, galaxies, historical missions, and astronaut biographical connections into a cohesive, responsive web platform backed by a relational database and type-safe APIs.",
      category: "Full Stack",
      technologies: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "MySQL 8.4",
        "Prisma ORM 7",
        "REST APIs",
      ],
      features: [
        "Interactive solar system explorer with planetary metrics, orbital periods, and satellite counts",
        "Deep space galaxies catalog with morphological classifications and light-year distances",
        "Historical space expeditions timeline with agency filtering and launch vehicle specs",
        "Astronaut profile directory linked with mission participation join tables",
        "Production REST APIs with query parameter whitelisting, pagination, and error envelopes",
        "Mobile-first responsive interface with cosmic glassmorphic aesthetics and starfield canvas",
      ],
      architecture: [
        "Next.js 16 App Router leveraging React Server Components and Turbopack compiler",
        "MySQL 8.4 LTS relational storage accessed through Prisma MariaDB custom driver adapter",
        "Standardized REST API route handlers with parameter validation and zero credential exposure",
        "Custom design tokens utilizing Tailwind CSS v4 theme variables and Lucide icons",
      ],
      implementationHighlights: [
        "Architected idempotent database seeding script verifying zero duplicate records on repeated execution",
        "Constructed standardized API response envelope utility guaranteeing uniform payload structures",
        "Implemented strict query sanitization and parameter bounds checking (limit 1-50, page >= 1)",
      ],
      challengesAndSolutions: [
        {
          challenge:
            "Ensuring compatibility between Prisma 7 driver adapters and Next.js Turbopack build-time prerendering.",
          solution:
            "Configured isolated client singleton patterns and re-threw Next.js internal control-flow exceptions to avoid prerendering bailout false positives.",
        },
        {
          challenge:
            "Maintaining relational referential integrity across astronauts and expeditions without artificial orphan records.",
          solution:
            "Designed composite unique join constraints in Prisma schema and verified relational lookups via automated integration test scripts.",
        },
      ],
      relatedProjectSlugs: ["notes-app", "heygen-video-ai", "sahayak-ai"],
      liveUrl: "/planets",
      isInternalRoute: true,
      githubUrl: undefined,
      featured: true,
      imagePath: "/images/projects/space-explorer.svg",
      imageAlt: "Space Explorer Astronomical Platform Interface Preview",
      accentColor: "cyan",
      audioTrack: {
        src: "/audio/space-explorer-ambient.wav",
        title: "Deep Space Cosmic Ambient",
        description: "Planetary drone and deep-space celestial harmonics.",
      },
    },
    {
      id: "heygen-video-ai",
      slug: "heygen-video-ai",
      title: "HeyGen / Video AI Tools",
      displayOrder: 3,
      shortDescription:
        "AI-driven video synthesis workflows and synthetic avatar generation interface connecting generative media APIs with interactive frontend controls.",
      fullDescription:
        "An innovative AI video generation project leveraging synthetic media APIs to automate video generation, script-to-speech synchronization, and dynamic avatar rendering. Features a structured user interface for inputting scripts, selecting voice avatars, monitoring generation status, and previewing generated video outputs.",
      problemSolved:
        "Creating professional video presentations typically requires video editing software, cameras, and studio setups. This project connects generative video APIs to a clean web dashboard, allowing users to generate avatar-driven videos directly from text scripts.",
      category: "AI & Integration",
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Video AI APIs",
        "Tailwind CSS",
      ],
      features: [
        "Script-to-video workflow interface with avatar customization",
        "Asynchronous video processing pipeline with polling and status callbacks",
        "Interactive video player preview with downloadable outputs",
        "Clean error handling for API quotas and media synthesis pipelines",
      ],
      architecture: [
        "Frontend React/Next.js dashboard with interactive state management",
        "API integration layer handling authentication, payload formatting, and webhooks",
        "Responsive media viewer optimized for various aspect ratios",
      ],
      implementationHighlights: [
        "Engineered polling mechanism to monitor remote asynchronous video generation jobs with progress bars",
        "Constructed modular avatar selection gallery with voice sample audio previewing",
        "Integrated client-side input validation to catch script length and parameter errors before API dispatch",
      ],
      challengesAndSolutions: [
        {
          challenge:
            "Managing unpredictable API rendering times ranging from 30 seconds to several minutes.",
          solution:
            "Implemented an exponential backoff polling strategy with clean visual progress states and user cancellation support.",
        },
      ],
      relatedProjectSlugs: ["sahayak-ai", "space-explorer", "butterfly-world"],
      liveUrl: undefined,
      githubUrl: undefined,
      featured: true,
      imagePath: "/images/projects/heygen-video-ai.svg",
      imageAlt: "HeyGen Video AI Tooling Interface Preview",
      accentColor: "purple",
    },
    {
      id: "butterfly-world",
      slug: "butterfly-world",
      title: "Butterfly World",
      displayOrder: 4,
      shortDescription:
        "Interactive fantasy world featuring animated environments, character interactions, day/night atmospheric transitions, and story-driven exploration.",
      fullDescription:
        "Butterfly World is an imaginative, interactive fantasy web experience built with React, Next.js, and modern CSS animation systems. Rather than a static catalog, it invites users into an animated fantasy realm featuring magical environments, day and night atmospheric lighting transitions, story-driven character interactions, and ambient soundscapes.",
      problemSolved:
        "Many interactive web experiences lack atmospheric immersion and responsive animation pacing. Butterfly World was crafted to demonstrate creative frontend engineering through dynamic ambient lighting, layered particle systems, and narrative character interactions.",
      category: "Frontend",
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "CSS Animations",
        "HTML5 Canvas",
      ],
      features: [
        "Interactive fantasy realm map with animated environmental layers and magical creatures",
        "Dynamic day/night lighting cycle with gradual ambient color temperature shifts",
        "Character interaction dialogues with branching story choices and character states",
        "Particle and weather visual effects powered by lightweight HTML5 Canvas routines",
        "Responsive world viewer adapting to desktop monitors and touch-enabled mobile screens",
      ],
      architecture: [
        "Component-driven scene hierarchy managing layered environmental parallax and animations",
        "State machine orchestrating time-of-day transitions and interactive dialogue progression",
        "Performance-optimized animation loops running smoothly without draining device battery",
      ],
      implementationHighlights: [
        "Developed custom ambient lighting CSS filters synchronizing background hues with day/night timers",
        "Built responsive character dialogue box with typing text effect and choice buttons",
        "Optimized canvas particle rendering to maintain steady 60fps on mobile viewports",
      ],
      challengesAndSolutions: [
        {
          challenge:
            "Preventing GPU rendering bottlenecks caused by multiple continuous animation layers on mobile browsers.",
          solution:
            "Applied CSS will-change properties strategically and throttled canvas particle calculations when user is idle or out of viewport.",
        },
      ],
      relatedProjectSlugs: ["notepad-app", "notes-app", "space-explorer"],
      liveUrl: undefined,
      githubUrl: undefined,
      featured: true,
      imagePath: "/images/projects/butterfly-world.svg",
      imageAlt: "Butterfly World Interactive Fantasy Realm Preview",
      accentColor: "emerald",
      audioTrack: {
        src: "/audio/butterfly-world-ambient.wav",
        title: "Peaceful Forest Ambient",
        description: "Magical nature instrumental with crystalline bell harmonics and forest breezes.",
      },
    },
    {
      id: "notes-app",
      slug: "notes-app",
      title: "Notes App",
      displayOrder: 5,
      shortDescription:
        "React-based productivity application featuring rich note creation, inline editing, keyword search, custom categories, note pinning, and LocalStorage persistence.",
      fullDescription:
        "Notes App is a fast, responsive note-taking application created with React, TypeScript, and Tailwind CSS. It empowers users to capture ideas, format thoughts, tag entries by category, pin crucial notes to the top of their board, and instantly search through their repository. All data persists reliably within the browser via the LocalStorage API, providing instant zero-latency access without requiring external servers.",
      problemSolved:
        "Users frequently need an immediate, distraction-free workspace for taking notes without the friction of account logins, slow cloud sync, or connection dropouts. Notes App provides immediate offline-first utility directly in the browser.",
      category: "Frontend",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "LocalStorage API",
        "Lucide Icons",
      ],
      features: [
        "Create, edit, pin, and delete notes with instant responsive feedback",
        "Category tagging and color-coded chips for organizational clarity",
        "Pin priority notes to always stay at the top of the collection",
        "Instant real-time search filtering across note titles and body content",
        "Reliable LocalStorage synchronization ensuring zero data loss across browser reloads",
        "Clean, minimalist dark interface designed for readability and focus",
      ],
      architecture: [
        "React functional component architecture utilizing custom hooks for storage persistence",
        "Normalized note data model storing identifiers, timestamps, categories, and pin states",
        "Debounced search filter ensuring instant UI updates without input lag",
      ],
      implementationHighlights: [
        "Engineered custom useLocalStorage hook with JSON parsing safety and fallback defaults",
        "Implemented intuitive pin-to-top sorting algorithm keeping pinned notes strictly prioritized",
        "Added quick category badge filtering allowing one-click narrowing of displayed notes",
      ],
      challengesAndSolutions: [
        {
          challenge:
            "Handling browser storage quota limits and avoiding JSON serialization errors on unexpected data types.",
          solution:
            "Wrapped storage transactions in defensive try-catch handlers with data sanitization before writing to LocalStorage.",
        },
      ],
      relatedProjectSlugs: ["notepad-app", "space-explorer", "sahayak-ai"],
      liveUrl: undefined,
      githubUrl: undefined,
      featured: true,
      imagePath: "/images/projects/notes-app.svg",
      imageAlt: "Notes App Productivity Interface Preview",
      accentColor: "indigo",
    },
    {
      id: "notepad-app",
      slug: "notepad-app",
      title: "Notepad App",
      displayOrder: 6,
      shortDescription:
        "Lightweight, distraction-free browser text editor with real-time word counting, character statistics, instant local autosave, and multi-format text export.",
      fullDescription:
        "Notepad App is a clean, minimalist browser text editor built with JavaScript, React, and Tailwind CSS. Tailored for drafting content, saving code snippets, and scratchpad note-taking, it runs entirely client-side with continuous LocalStorage autosave, live text metrics (words, characters, reading time), and one-click file export capabilities.",
      problemSolved:
        "Traditional word processors are heavy and slow to open when someone just wants to jot down a quick code snippet or draft a paragraph. Notepad App delivers instant-loading, distraction-free text editing in the browser.",
      category: "Web App",
      technologies: [
        "JavaScript",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "LocalStorage API",
      ],
      features: [
        "Zero-latency text editing canvas with clear monospace and clean sans-serif typography",
        "Live text statistics calculating word count, character count, and reading duration",
        "Automatic background saving to browser local storage on every keystroke",
        "One-click file export to .txt and .md formats plus quick copy-to-clipboard button",
        "Dark mode optimized for eye comfort during long writing sessions",
      ],
      architecture: [
        "Lightweight React component with controlled textarea state management",
        "Efficient text metric computation using regex word-boundary parsing",
        "Direct DOM Blob file download triggering without server round-trips",
      ],
      implementationHighlights: [
        "Created client-side Blob generator enabling instant file downloads directly from memory",
        "Implemented discreet autosave indicator showing 'Saved locally' confirmation",
        "Engineered keyboard shortcut handlers (Ctrl+S, Ctrl+C) for smooth editing workflows",
      ],
      challengesAndSolutions: [
        {
          challenge:
            "Preventing high-frequency autosave operations from degrading text typing smoothness on older devices.",
          solution:
            "Debounced local storage writes by 300ms while keeping internal React state immediately responsive.",
        },
      ],
      relatedProjectSlugs: ["notes-app", "butterfly-world", "space-explorer"],
      liveUrl: undefined,
      githubUrl: undefined,
      featured: false,
      imagePath: "/images/projects/notepad-app.svg",
      imageAlt: "Notepad App Distraction-Free Text Editor Preview",
      accentColor: "cyan",
    },
    {
      id: "sahayak-ai",
      slug: "sahayak-ai",
      title: "Sahayak AI",
      displayOrder: 7,
      shortDescription:
        "Intelligent multilingual assistant platform empowering users with contextual guidance, prompt templates, and conversational information assistance.",
      fullDescription:
        "Sahayak AI is an intelligent virtual assistant web application built with Next.js, React, TypeScript, and Tailwind CSS. Engineered to provide accessible guidance in everyday tasks, it features conversational interaction, prompt templates for common workflows, multilingual text assistance, and clean markdown answer rendering.",
      problemSolved:
        "Many AI tools have complex interfaces that can be intimidating for non-technical users. Sahayak AI simplifies interactions with pre-configured action templates, intuitive chat bubbles, and multilingual query support.",
      category: "AI & Integration",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
      ],
      features: [
        "Conversational user interface with markdown response rendering and code formatting",
        "Multilingual input processing and contextual assistant guidance",
        "Quick action templates for summarizing, letter drafting, and query resolution",
        "Clear session history management with responsive mobile-friendly chat view",
        "Safe error handling and user notification when external APIs encounter timeouts",
      ],
      architecture: [
        "Next.js frontend with modern chat message bubble rendering and streaming state",
        "API integration layer handling request validation and model routing",
        "Modular prompt template library for targeted everyday assistance queries",
      ],
      implementationHighlights: [
        "Implemented responsive chat layout with auto-scrolling message container",
        "Created prompt shortcut pills allowing users to trigger complex queries with one tap",
        "Engineered markdown parser rendering code blocks with syntax highlighting",
      ],
      challengesAndSolutions: [
        {
          challenge:
            "Maintaining clean conversation state and handling network reconnects gracefully.",
          solution:
            "Stored chat session history in client state with clear retry buttons when a network response fails.",
        },
      ],
      relatedProjectSlugs: ["heygen-video-ai", "space-explorer", "notes-app"],
      liveUrl: undefined,
      githubUrl: undefined,
      featured: true,
      imagePath: "/images/projects/sahayak-ai.svg",
      imageAlt: "Sahayak AI Assistant Interface Preview",
      accentColor: "purple",
    },
  ],

  experience: [
    {
      company: "Geecon Systems Pvt. Ltd.",
      role: "Software Engineering & Development",
      period: "Professional Experience",
      description:
        "Contributed to full-stack and frontend development initiatives across multiple client projects, focusing on scalable UI architecture, seamless API integration, and modern web application development.",
      workAreas: [
        "Frontend UI development with React, Next.js, and modern CSS frameworks",
        "API integration connecting dynamic frontends to backend services and third-party endpoints",
        "React / Next.js component architecture, performance optimization, and responsive design",
        "Video AI project development: implementing interactive workflows and synthetic media tooling",
        "Global HR project: developing responsive user interfaces, forms, and data visualization modules",
      ],
      projectsMentioned: ["Video AI Project", "Global HR Project"],
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Tailwind CSS",
        "REST APIs",
      ],
    },
  ],

  education: [
    {
      institution: "Higher Education / University Program",
      fieldOfStudy: "Computer Science & Information Technology",
      degree: "Undergraduate Studies in Computer Applications / Technology",
      description:
        "Comprehensive coursework in software engineering, object-oriented programming, data structures, database management systems, and web technologies.",
    },
  ],

  contact: {
    name: "Rahul Yadav",
    phone: "+91 7084939465",
    phoneRaw: "+917084939465",
    whatsappUrl: "https://wa.me/917084939465",
    email: "rahulwebdev4@gmail.com",
    githubPlaceholder: "GitHub Profile (Available Upon Request)",
    linkedinPlaceholder: "LinkedIn Profile (Available Upon Request)",
    ctaMessage:
      "Have an engineering role, collaboration proposal, or project discussion? Connect directly via email, phone, WhatsApp, or through the verified contact form below.",
  },
};
