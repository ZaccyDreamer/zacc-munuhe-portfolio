import { GitHubRepoItem } from '../data/githubFallback';

export type ProjectCategory =
  | 'All'
  | 'Embedded Systems'
  | 'AI / Machine Learning'
  | 'Web Development'
  | 'Robotics and Automation'
  | 'Electronics and PCB Design'
  | 'CAD / 3D Modelling'
  | 'Experimental Projects';

export interface CuratedProjectDossier {
  id: string;
  repoName?: string;
  title: string;
  shortDescription: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  status: 'Deployed Website' | 'Working Prototype' | 'MVP / Development' | 'Experimental Prototype' | 'Hardware Reference' | 'CAD Collection';
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  video?: string;
  overview: string;
  problemAddressed: string;
  howItWorks: string;
  hardwareAndSoftware: string[];
  contribution: string;
  isWebShowcase?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Embedded Systems',
  'AI / Machine Learning',
  'Web Development',
  'Robotics and Automation',
  'Electronics and PCB Design',
  'CAD / 3D Modelling',
  'Experimental Projects',
];

export const CURATED_DOSSIERS: CuratedProjectDossier[] = [
  {
    id: 'unmta-website',
    repoName: 'UNMTA',
    title: 'UNMTA — University of Nairobi Microprocessor Technology Association',
    shortDescription:
      'Official static web platform for UNMTA highlighting student hackathons, alumni talks, industry collaborations, and leadership.',
    category: 'Web Development',
    featured: true,
    status: 'Deployed Website',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    githubUrl: 'https://github.com/ZaccyDreamer/UNMTA',
    liveUrl: 'https://unmta.vercel.app',
    image: '/media/uon-main-premise.jpeg',
    overview:
      'Official digital presence for the University of Nairobi Microprocessor Technology Association (UNMTA), built as a zero-dependency, fast-loading static site.',
    problemAddressed:
      'Students, prospective members, and industry partners lacked a central, lightweight hub for UNMTA activities, leadership structure, and event documentation.',
    howItWorks:
      'Modular static architecture using data-driven JavaScript (data.js) rendered cleanly into campus galleries, activity cards, collaborations, and WhatsApp/social links, deployed automatically via Vercel.',
    hardwareAndSoftware: ['Plain HTML / CSS / JavaScript', 'Custom build script (Node)', 'Vercel static hosting'],
    contribution:
      'Designed, built, and deployed the UNMTA portal while serving as Secretary-General of the association.',
    isWebShowcase: true,
  },
  {
    id: 'connect-all-alumni',
    repoName: 'CONNECT-ALL-ALUMNI',
    title: 'CONNECT ALL ALUMNI — Alumni Networking Platform',
    shortDescription:
      'Full-stack PERN alumni network connecting graduates and students through shared schools, workplaces, posts, and real-time chat.',
    category: 'Web Development',
    featured: true,
    status: 'MVP / Development',
    technologies: ['TypeScript', 'React', 'Vite', 'Express', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/ZaccyDreamer/CONNECT-ALL-ALUMNI',
    overview:
      'A full-stack alumni networking application built on a PostgreSQL, Express, React, and Node.js (PERN) architecture.',
    problemAddressed:
      'Alumni networks are often fragmented across informal chat groups, making it hard to search peers by school history, workplace, or mentorship availability.',
    howItWorks:
      'JWT + bcrypt authentication secures user profiles with primary, high school, university, and career records. Users search by institution or company, publish posts, interact, and message peers.',
    hardwareAndSoftware: ['React (TypeScript) + Vite', 'Node.js + Express + JWT', 'PostgreSQL relational schema', 'Docker Compose'],
    contribution:
      'Architected the full-stack repository, relational schema, authentication workflow, and frontend experience.',
    isWebShowcase: true,
  },
  {
    id: 'dreamopps-intelligence',
    repoName: 'DreamOpps-Intelligence',
    title: 'DreamOpps Intelligence — Student Opportunity Discovery MVP',
    shortDescription:
      'Explainable student opportunity matcher for scholarships, internships, fellowships, and grants with application tracking.',
    category: 'AI / Machine Learning',
    featured: true,
    status: 'MVP / Development',
    technologies: ['React', 'Vite', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma'],
    githubUrl: 'https://github.com/ZaccyDreamer/DreamOpps-Intelligence',
    overview:
      'Student opportunity-discovery platform featuring searchable listings, eligibility context, explainable deterministic matching, saved items, and an application tracker.',
    problemAddressed:
      'University students miss scholarships, internships, and grants because eligibility criteria are buried across scattered portals without personalized matching rationale.',
    howItWorks:
      'Combines an Express REST API with scrypt session security and PostgreSQL/Prisma models. Its matching engine explicitly separates eligibility conflicts from missing profile fields using demonstration records.',
    hardwareAndSoftware: ['React + Vite + TypeScript', 'Express REST API + scrypt auth', 'PostgreSQL + Prisma ORM'],
    contribution:
      'Designed the full-stack architecture, explainable matching logic, student dashboard, and admin review workflow.',
    isWebShowcase: true,
  },
  {
    id: 'peniel-prizac',
    repoName: 'peniel_web',
    title: 'Peniel Prizac Investments Website',
    shortDescription:
      'Multi-page static business website for Peniel Prizac Investments, a Kenyan land and property sales company.',
    category: 'Web Development',
    featured: true,
    status: 'Deployed Website',
    technologies: ['HTML5', 'CSS3', 'Responsive Design', 'Vercel'],
    githubUrl: 'https://github.com/ZaccyDreamer/peniel_web',
    liveUrl: 'https://peniel-web-gamma.vercel.app',
    overview:
      'Clean commercial showcase website for Peniel Prizac Investments presenting available Kenyan land parcels (Malindi, Gilgil, Mbaruk, Eburu) and inquiry channels.',
    problemAddressed:
      'Gave a Kenyan real-estate and land investment company a structured, trustworthy online storefront replacing ad-hoc social posts.',
    howItWorks:
      'Multi-page static HTML/CSS architecture (Home, About, Services, Contacts) optimized for fast mobile loading and clear property photography.',
    hardwareAndSoftware: ['HTML5', 'CSS3', 'Google Fonts & FontAwesome', 'Vercel'],
    contribution:
      'Built the complete website layout, navigation, styling, and deployment configuration.',
    isWebShowcase: true,
  },
  {
    id: 'acoustic-tomography',
    repoName: 'greensense2',
    title: 'Spatiotemporal Acoustic Tomography Sensor Array',
    shortDescription:
      'Experimental 3D thermal/wind mapping using ultrasonic Time-of-Flight physics, LM358 op-amps, 4 Pico W nodes, and an ESP32 master AP.',
    category: 'Experimental Projects',
    featured: true,
    status: 'Experimental Prototype',
    technologies: ['ESP32', 'Raspberry Pi Pico W', 'HC-SR04', 'LM358 Op-Amp', 'MicroPython', 'UDP'],
    githubUrl: 'https://github.com/ZaccyDreamer/greensense2',
    overview:
      'Experimental acoustic tomography setup exploring an alternative, contact-free way to map spatial air temperature across a 2D/3D grid using sound velocity.',
    problemAddressed:
      'Point thermistors only sample single coordinates; measuring spatial thermal gradients across an enclosure requires dense wiring or expensive thermal cameras.',
    howItWorks:
      'Desoldered HC-SR04 TX/RX transducers fire timed acoustic pulses across a 4-node Pico W perimeter. Weak analog RX echoes are amplified via LM358 op-amps, microsecond Time-of-Flight is converted to air temperature via T = 273.15 * ((v/331.3)^2 - 1), and an ESP32 AP applies Algebraic Reconstruction Technique (ART) across intersecting paths.',
    hardwareAndSoftware: ['1x ESP32 (Wi-Fi AP & ART solver)', '4x Raspberry Pi Pico W edge nodes', '4x HC-SR04 transducers + LM358 op-amps', 'MicroPython UDP orchestration'],
    contribution:
      'Authored the build guide, analog op-amp conditioning schematic, and distributed node synchronization architecture.',
  },
  {
    id: 'greensense-pro-rt',
    repoName: 'greensense',
    title: 'GreenSense Pro RT — Real-Time Ultrasonic Telemetry',
    shortDescription:
      'Distributed C firmware for Raspberry Pi Pico W delivering 500ms ultrasonic temperature telemetry to a live embedded web dashboard.',
    category: 'Embedded Systems',
    featured: true,
    status: 'Working Prototype',
    technologies: ['C', 'Pico SDK', 'lwIP', 'Raspberry Pi Pico W', 'HC-SR04'],
    githubUrl: 'https://github.com/ZaccyDreamer/greensense',
    image: '/media/pico.png',
    overview:
      'Real-time distributed temperature sensing network built in C with the Raspberry Pi Pico SDK and lwIP stack.',
    problemAddressed:
      'Demonstrates sub-second wireless telemetry and fault diagnostics (heartbeat loss and echo timeout detection) across multiple microcontroller sensor nodes.',
    howItWorks:
      'One Main Pico W node aggregates packets from up to four wireless Sensor Nodes and serves a zero-cache HTML telemetry dashboard every 500ms, flagging disconnected nodes as OFF and sensor faults as ERR!.',
    hardwareAndSoftware: ['Raspberry Pi Pico W (C / Pico SDK)', 'lwIP TCP/IP stack', 'HC-SR04 ultrasonic sensors', 'Embedded HTML dashboard'],
    contribution:
      'Configured, built, and tested distributed C node firmware and dashboard integration.',
  },
  {
    id: 'embedded-systems-log',
    repoName: 'Embedded-systems',
    title: 'Afretec Embedded Systems Engineering Log',
    shortDescription:
      'Weekly engineering documentation covering bare-metal C, TinkerCAD simulations, Raspberry Pi Pico W Wi-Fi web servers, ADC/DAC, and ESP-IDF.',
    category: 'Embedded Systems',
    featured: true,
    status: 'Deployed Website',
    technologies: ['Raspberry Pi Pico W', 'ESP32', 'C', 'MicroPython', 'TinkerCAD', 'HTML/CSS'],
    githubUrl: 'https://github.com/ZaccyDreamer/Embedded-systems',
    liveUrl: 'https://embedded-systems-nine.vercel.app',
    image: '/media/tinker.png',
    video: 'https://raw.githubusercontent.com/ZaccyDreamer/Embedded-systems/main/vid1.mp4',
    overview:
      'Comprehensive technical engineering log documenting structured Afretec / Gearbox–Europlacer embedded systems training.',
    problemAddressed:
      'Maintains reproducible documentation of hardware experiments, circuit simulations, microcontroller datasheets, and lab prototypes.',
    howItWorks:
      'Organizes weekly technical write-ups alongside TinkerCAD circuit captures, lab bench photos, and Pico W demonstration videos deployed as a fast static portal.',
    hardwareAndSoftware: ['Raspberry Pi Pico & Pico W', 'C & MicroPython', 'TinkerCAD simulation', 'Arduino IDE & ESP-IDF'],
    contribution:
      'Authored all weekly logs, built physical lab circuits, and documented smart-classroom and bench prototypes.',
    isWebShowcase: true,
  },
  {
    id: 'esp32-encoder-oled',
    repoName: 'esp32-encoder-oled',
    title: 'ESP32-C3 Rotary Encoder & SSD1306 OLED UI',
    shortDescription:
      'MicroPython embedded menu navigation and live parameter editor bridging an EC11 rotary encoder with an I2C SSD1306 OLED.',
    category: 'Embedded Systems',
    featured: false,
    status: 'Working Prototype',
    technologies: ['ESP32-C3', 'MicroPython', 'I2C', 'SSD1306 OLED', 'Rotary Encoder'],
    githubUrl: 'https://github.com/ZaccyDreamer/esp32-encoder-oled',
    overview:
      'Responsive hardware user interface for ESP32-C3 allowing tactile menu navigation and real-time setpoint editing (Temperature, Humidity, Voltage) on a 128x64 OLED display.',
    problemAddressed:
      'Standalone embedded instruments need reliable physical controls without relying on a phone or PC serial terminal.',
    howItWorks:
      'Interrupt-driven EC11 rotary encoder quadrature decoding updates menu state and live parameter values rendered over I2C to an SSD1306 OLED.',
    hardwareAndSoftware: ['ESP32-C3 microcontroller', 'SSD1306 128x64 I2C OLED', 'EC11 Rotary Encoder', 'MicroPython'],
    contribution:
      'Adapted and tested rotary menu firmware and hardware pin mapping.',
  },
  {
    id: 'openscad-models',
    repoName: 'open-scad-general',
    title: 'OpenSCAD Parametric CAD & Raspberry Pi Enclosures',
    shortDescription:
      'Parametric 3D CAD models for Raspberry Pi 4 & Pi 5 enclosures, engraved housings, and architectural stair geometries with STL export.',
    category: 'CAD / 3D Modelling',
    featured: true,
    status: 'CAD Collection',
    technologies: ['OpenSCAD', 'STL', '3D Printing', 'Parametric CAD'],
    githubUrl: 'https://github.com/ZaccyDreamer/open-scad-general',
    overview:
      'Curated OpenSCAD code-driven 3D modeling repository containing custom Raspberry Pi 4 and Raspberry Pi 5 cases, personalized engraving modules, and structural geometry exports.',
    problemAddressed:
      'Hardware prototypes need repeatable, dimensionally accurate enclosures where port cutouts and mounting standoffs can be tweaked in code.',
    howItWorks:
      'Uses declarative OpenSCAD CSG (Constructive Solid Geometry) primitives, difference/union operations, and linear extrusion to compile directly into printable .stl meshes.',
    hardwareAndSoftware: ['OpenSCAD CSG scripts (.scad)', 'STL mesh exports', 'Raspberry Pi 4 & 5 mechanical specs'],
    contribution:
      'Authored and organized parametric .scad designs and exported printable STL geometry.',
  },
  {
    id: 'microtech-summarizer',
    repoName: 'MicroTech-Summarizer',
    title: 'MicroTech Lecture Summarizer',
    shortDescription:
      'Browser-based engineering PDF condenser built to distill dense Microprocessor, Control Systems, and Instrumentation lecture notes.',
    category: 'AI / Machine Learning',
    featured: false,
    status: 'Deployed Website',
    technologies: ['JavaScript', 'PDF.js', 'jsPDF', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/ZaccyDreamer/MicroTech-Summarizer',
    liveUrl: 'https://micro-tech-summarizer.vercel.app',
    overview:
      'Client-side study tool engineered specifically for University of Nairobi Microprocessor Technology, Control Systems, and Instrumentation coursework.',
    problemAddressed:
      'Dense engineering lecture slide decks and PDFs make rapid exam revision slow and overwhelming.',
    howItWorks:
      'Extracts text in-browser using PDF.js, condenses key concepts and formulas toward ~25% length, and exports formatted study sheets via jsPDF.',
    hardwareAndSoftware: ['HTML5 / Tailwind CSS', 'PDF.js & jsPDF', 'Vercel deployment'],
    contribution:
      'Built and deployed the web application tailored to engineering lecture structures.',
    isWebShowcase: true,
  },
  {
    id: 'ai-notification-agent',
    repoName: 'ai-notification-agent',
    title: 'AI Notification Agent — Automated Opportunity & Alert Pipeline',
    shortDescription:
      'Modular Python agent scanning scholarships, UoN careers, government tenders, email alerts, and NSE investment trends.',
    category: 'AI / Machine Learning',
    featured: false,
    status: 'MVP / Development',
    technologies: ['Python', 'Automation', 'Email Parsing', 'Web Monitoring'],
    githubUrl: 'https://github.com/ZaccyDreamer/ai-notification-agent',
    overview:
      'Automated Python monitoring pipeline organized into specialized finder and parser modules for Kenyan opportunities and financial signals.',
    problemAddressed:
      'Tracking county bursaries, University of Nairobi career updates, public tenders, and market notices manually across portals leads to missed deadlines.',
    howItWorks:
      'Scheduled Python modules (scholarship_finder, uon_monitor, tender_finder, email_parser, investment_advisor) gather structured updates and route digests via WhatsApp.',
    hardwareAndSoftware: ['Python 3', 'Modular scraper/parser pipeline', 'Environment-configured secrets'],
    contribution:
      'Designed and implemented the multi-module monitoring architecture and alert routing.',
  },
  {
    id: 'uon-eoms',
    repoName: 'uon-eoms',
    title: 'UoN-EOMS — Electoral & Organization Management System',
    shortDescription:
      'Student organization election & governance platform combining a Rust (Actix-Web) + PostgreSQL backend with a Next.js TypeScript frontend.',
    category: 'Web Development',
    featured: false,
    status: 'MVP / Development',
    technologies: ['Rust', 'Actix-Web', 'Diesel', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/ZaccyDreamer/uon-eoms',
    overview:
      'Full-stack electoral and organization platform tailored for University of Nairobi student societies such as UNMTA and ONUSS.',
    problemAddressed:
      'Student society elections require verifiable one-person-one-vote integrity, departmental organization management, and transparent real-time tallying.',
    howItWorks:
      'Containerized Docker Compose stack pairing a high-throughput Rust Actix-Web + Diesel API with a Next.js TypeScript client.',
    hardwareAndSoftware: ['Rust (Actix-Web, Diesel)', 'PostgreSQL', 'Next.js + TypeScript', 'Docker Compose'],
    contribution:
      'Architected the Rust API and Next.js frontend structure for campus student elections.',
  },
  {
    id: 'local-chat-rust',
    repoName: 'Local-chat',
    title: 'Local-chat — Offline P2P LAN Mesh Messenger',
    shortDescription:
      'Zero-configuration Rust peer-to-peer LAN mesh chat using UDP peer discovery and TCP message relaying.',
    category: 'Web Development',
    featured: false,
    status: 'Working Prototype',
    technologies: ['Rust', 'UDP', 'TCP', 'P2P Mesh', 'CLI'],
    githubUrl: 'https://github.com/ZaccyDreamer/Local-chat',
    overview:
      'Decentralized offline local-area-network chat engine written in Rust without needing internet access or a central server.',
    problemAddressed:
      'Enables resilient terminal messaging across lab or campus local networks even when external internet connectivity is unavailable.',
    howItWorks:
      'Nodes broadcast presence via UDP discovery, establish TCP peer links, deduplicate packet IDs, and relay messages across the local mesh.',
    hardwareAndSoftware: ['Rust', 'Standard socket networking (UDP/TCP)', 'CLI interface'],
    contribution:
      'Implemented peer discovery, message deduplication, and TCP mesh relay in Rust.',
  },
  {
    id: 'dreamshield-vpn',
    repoName: 'DreamShield',
    title: 'DreamShield — Android DNS Filtering VPN',
    shortDescription:
      'Kotlin Android DNS-level filtering VPN built on Android VpnService forwarding clean queries to Quad9 without HTTPS interception.',
    category: 'Web Development',
    featured: false,
    status: 'MVP / Development',
    technologies: ['Kotlin', 'Android VpnService', 'DNS', 'Quad9'],
    githubUrl: 'https://github.com/ZaccyDreamer/DreamShield',
    overview:
      'Native Android network utility implementing a local TUN DNS resolver at 10.77.0.1 using Android VpnService.',
    problemAddressed:
      'Provides lightweight domain blocking on Android 8.0+ without installing invasive root certificates or performing TLS interception.',
    howItWorks:
      'Captures IPv4 UDP DNS packets from the TUN descriptor, returns NXDOMAIN for blocked domains, and forwards safe queries upstream to Quad9 (9.9.9.9).',
    hardwareAndSoftware: ['Kotlin', 'Android SDK (API 26+)', 'Gradle', 'UDP/DNS packet parser'],
    contribution:
      'Engineered the Android VpnService packet loop and DNS filtering architecture.',
  },
  {
    id: 'pico-evb-reference',
    repoName: 'PICO-EVB',
    title: 'Raspberry Pi Pico / Pico W Industrial Evaluation Board',
    shortDescription:
      'Open-hardware electronics reference featuring optoisolated 3.3–30VDC / 110–220VAC inputs and four 15A/240VAC relays.',
    category: 'Electronics and PCB Design',
    featured: false,
    status: 'Hardware Reference',
    technologies: ['PCB Design', 'Optoisolation', 'Relays', 'Raspberry Pi Pico W', 'CERN OHL'],
    githubUrl: 'https://github.com/ZaccyDreamer/PICO-EVB',
    overview:
      'Hardware evaluation reference forked for industrial control study—bridging 3.3V microcontroller logic with optoisolated inputs and high-power AC relays.',
    problemAddressed:
      'Directly interfacing low-voltage RP2040 pins to industrial DC/AC loads risks catastrophic damage without galvanic isolation and relay driver stages.',
    howItWorks:
      'Uses optocouplers on input channels and relay driver transistors to safely switch up to four 15A/240VAC loads from a Pico W.',
    hardwareAndSoftware: ['RP2040 / Pico W', 'Optoisolators', '15A/240VAC relays', 'KiCad / Open Hardware schematics'],
    contribution:
      'Maintained as an active PCB & industrial-interfacing hardware reference for control coursework.',
  },
  {
    id: 'smart-parking-prototype',
    title: 'Smart Parking Concept (Pico W + Ultrasonic + RFID)',
    shortDescription:
      'Prototype area combining ultrasonic slot occupancy detection, RFID access control, and status indicators on Raspberry Pi Pico W.',
    category: 'Robotics and Automation',
    featured: false,
    status: 'Experimental Prototype',
    technologies: ['Raspberry Pi Pico W', 'Ultrasonic Sensor', 'RFID RC522', 'Servo/LEDs'],
    githubUrl: 'https://github.com/ZaccyDreamer',
    overview:
      'Hardware prototype concept documented in Zacc’s engineering roadmap combining automated vehicle sensing with RFID gate verification.',
    problemAddressed:
      'Manual campus or urban parking management wastes time and lacks automated gate access and real-time bay availability feedback.',
    howItWorks:
      'Ultrasonic ranging detects bay occupancy, RC522 RFID authenticates authorized tags, and indicator LEDs/servo barriers reflect access state.',
    hardwareAndSoftware: ['Raspberry Pi Pico W', 'HC-SR04 Ultrasonic', 'MFRC522 RFID', 'Status LEDs & Servo'],
    contribution:
      'Conceptualized and actively prototyping sensing, access control, and indicator subsystems.',
  },
  {
    id: 'pico-radar-surveillance',
    title: 'Microcontroller Servo-Scanning Radar & Surveillance Concept',
    shortDescription:
      'Servo-swept ultrasonic ranging prototype exploring angular obstacle mapping and surveillance telemetry.',
    category: 'Robotics and Automation',
    featured: false,
    status: 'Experimental Prototype',
    technologies: ['Raspberry Pi Pico W', 'ESP32', 'Servo Actuation', 'Ultrasonic Sensing'],
    githubUrl: 'https://github.com/ZaccyDreamer',
    overview:
      'Prototype robotics experiment pairing precision PWM servo sweeps with ultrasonic echo timing to plot radial distance readings.',
    problemAddressed:
      'Low-cost robotics platforms require spatial obstacle awareness without expensive LiDAR modules.',
    howItWorks:
      'A microcontroller steps a servo across a 0–180° arc, samples ultrasonic echo pulses at each angle, and streams (angle, distance) pairs for polar visualization.',
    hardwareAndSoftware: ['Microcontroller PWM', 'SG90/MG90S Servo', 'HC-SR04 sensor'],
    contribution:
      'Designed servo-sweep sensing concept and active prototype iterations.',
  },
  {
    id: 'graduation-web',
    repoName: 'Graduation',
    title: 'Chapter-Based Graduation Tribute Web App',
    shortDescription:
      'Responsive chapter-driven interactive story and media experience deployed on Vercel.',
    category: 'Web Development',
    featured: false,
    status: 'Deployed Website',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    githubUrl: 'https://github.com/ZaccyDreamer/Graduation',
    liveUrl: 'https://graduation-ruby-six.vercel.app',
    overview:
      'Lightweight, responsive chapter-based web application crafted with clean typography, portrait framing, and interactive lightbox viewing.',
    problemAddressed:
      'Created a calm, distraction-free digital keepsake accessible on mobile and desktop browsers.',
    howItWorks:
      'Plain HTML, CSS, and modular JS chapters with graceful image fallbacks and zero heavy framework overhead.',
    hardwareAndSoftware: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Vercel'],
    contribution:
      'Built the responsive chapter layout, interaction logic, and deployment.',
    isWebShowcase: true,
  },
];

export function categorizeGitHubRepo(repo: GitHubRepoItem): Exclude<ProjectCategory, 'All'> {
  const curated = CURATED_DOSSIERS.find((d) => d.repoName?.toLowerCase() === repo.name.toLowerCase());
  if (curated) return curated.category;

  const text = `${repo.name} ${repo.description ?? ''} ${repo.topics.join(' ')} ${repo.language ?? ''}`.toLowerCase();

  if (text.includes('openscad') || text.includes('scad') || text.includes('freecad') || text.includes('cad')) {
    return 'CAD / 3D Modelling';
  }
  if (text.includes('pcb') || text.includes('evb') || text.includes('optoisolat') || text.includes('circuit')) {
    return 'Electronics and PCB Design';
  }
  if (text.includes('tomography') || text.includes('radar') || text.includes('experiment')) {
    return 'Experimental Projects';
  }
  if (text.includes('robot') || text.includes('blockly') || text.includes('automation')) {
    return 'Robotics and Automation';
  }
  if (
    text.includes('pico') ||
    text.includes('esp32') ||
    text.includes('embedded') ||
    text.includes('micropython') ||
    repo.language === 'C' ||
    repo.language === 'C++'
  ) {
    return 'Embedded Systems';
  }
  if (
    text.includes('ai') ||
    text.includes('ml') ||
    text.includes('summarizer') ||
    text.includes('intelligence') ||
    text.includes('agent')
  ) {
    return 'AI / Machine Learning';
  }
  return 'Web Development';
}

export function buildMergedProjects(repos: GitHubRepoItem[]): CuratedProjectDossier[] {
  const result: CuratedProjectDossier[] = [...CURATED_DOSSIERS];
  const seenRepos = new Set(
    CURATED_DOSSIERS.map((d) => d.repoName?.toLowerCase()).filter(Boolean) as string[]
  );

  // Exclude pure profile meta/fork-noise unless genuinely engineering-relevant
  const ignoredRepos = new Set(['zaccydreamer', 'github-profile-trophy', 'aetheris', 'aetheris_vanguard']);

  for (const repo of repos) {
    const key = repo.name.toLowerCase();
    if (seenRepos.has(key) || ignoredRepos.has(key)) continue;

    // Skip empty forks with no description unless meaningful
    if (repo.fork && !repo.description) continue;

    const category = categorizeGitHubRepo(repo);
    const liveUrl =
      repo.homepage && repo.homepage.startsWith('http')
        ? repo.homepage
        : undefined;

    result.push({
      id: `gh-${repo.name.toLowerCase()}`,
      repoName: repo.name,
      title: repo.name.replace(/[-_]+/g, ' '),
      shortDescription:
        repo.description ||
        `Public ${repo.language || 'software'} repository from github.com/ZaccyDreamer.`,
      category,
      featured: false,
      status: liveUrl ? 'Deployed Website' : 'MVP / Development',
      technologies: [
        ...(repo.language ? [repo.language] : []),
        ...repo.topics.slice(0, 4),
      ].length > 0
        ? [...(repo.language ? [repo.language] : []), ...repo.topics.slice(0, 4)]
        : ['GitHub Repository'],
      githubUrl: repo.html_url,
      liveUrl,
      overview:
        repo.description ||
        `Public repository hosted at ${repo.full_name}. Inspect the repository for current source files and commit history.`,
      problemAddressed:
        'See the linked GitHub repository README and source tree for problem framing and implementation notes.',
      howItWorks: `Implemented primarily in ${repo.language || 'open-source code'} on branch "${repo.default_branch}". Last updated ${repo.updated_at.slice(0, 10)}.`,
      hardwareAndSoftware: [
        ...(repo.language ? [`Primary Language: ${repo.language}`] : []),
        ...repo.topics,
      ],
      contribution: 'Authored and maintained in Zacc Munuhe’s public GitHub portfolio.',
      isWebShowcase: Boolean(liveUrl) || repo.name.toLowerCase() === 'crimson-secure' || repo.name.toLowerCase() === 'simple777',
    });
  }

  return result;
}
