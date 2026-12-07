export interface SocialLinkConfig {
  id:
    | 'github'
    | 'linkedin'
    | 'email'
    | 'instagram'
    | 'facebook'
    | 'tiktok'
    | 'twitter'
    | 'youtube'
    | 'telegram'
    | 'whatsapp';
  label: string;
  url: string | null;
  handle: string;
  configured: boolean;
  note?: string;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  dateEditable?: boolean;
  category: 'Education' | 'Embedded' | 'AI & Software' | 'CAD & Hardware' | 'Leadership' | 'Ambition';
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
  projectRepoUrl?: string;
  projectLiveUrl?: string;
  media?: {
    type: 'image' | 'video';
    src: string;
    caption: string;
  };
}

export interface MediaAssetItem {
  id: string;
  title: string;
  category: 'Hardware & Prototypes' | 'Engineering Experiments' | 'University & UNMTA' | 'CAD & 3D Modelling' | 'Behind the Scenes';
  type: 'image' | 'video' | 'placeholder';
  src?: string;
  poster?: string;
  caption: string;
  sourceRepo?: string;
  dateLabel?: string;
}

export const portfolioConfig = {
  brand: {
    name: 'ZACC MUNUHE',
    monogram: 'ZM',
    handle: 'ZaccyDreamer',
    tagline: 'Embedded Systems Developer | AI/ML Enthusiast | Engineering Technologist | Software Developer',
    location: 'Nairobi, Kenya',
  },

  hero: {
    greeting: 'Nairobi, Kenya · University of Nairobi',
    headline: 'I build at the intersection of hardware, software and intelligent systems.',
    supportingText:
      'Exploring embedded systems, artificial intelligence, robotics and engineering innovation while turning ideas into practical solutions.',
    typingInterests: [
      'Embedded Systems & Microcontrollers',
      'Artificial Intelligence & Machine Learning',
      'Robotics & Automation',
      'Instrumentation & Control Systems',
      'Electronics & PCB Design',
      'OpenSCAD & Mechanical 3D Design',
      'Full-Stack Software & Rust',
      'Linux & Open-Source Technologies',
    ],
    infoStrip: [
      'University of Nairobi',
      'Embedded Systems',
      'AI & Machine Learning',
      'Engineering and Innovation',
    ],
    // Supplied portrait from ZaccyDreamer/Embedded-systems (about.html -> img1.jpeg)
    profileImage: '/media/profile-zacc.jpeg',
    profileAlt: 'Zacc Munuhe — Embedded Systems and Software Developer',
  },

  // Set cvUrl to a real file path (e.g. '/assets/Zacc-Munuhe-CV.pdf') when ready to enable the Download CV button.
  cv: {
    available: false,
    cvUrl: '',
    label: 'Download CV',
  },

  education: {
    institution: 'University of Nairobi',
    degree: 'Bachelor of Science in Microprocessor Technology, Control and Instrumentation Engineering',
    level: 'Second-Year Undergraduate',
    location: 'Nairobi, Kenya',
    trainingPrograms: [
      'Afretec / Gearbox–Europlacer Embedded Systems Training',
    ],
  },

  about: {
    summary:
      'Second-year Microprocessor Technology, Control and Instrumentation Engineering undergraduate at the University of Nairobi, building systems where physical silicon, control theory, and intelligent software converge.',
    pillars: [
      {
        id: 'academic',
        label: 'Academic Foundation',
        title: 'Microprocessor Technology, Control & Instrumentation',
        points: [
          'Pursuing a BSc in Microprocessor Technology, Control and Instrumentation Engineering at the University of Nairobi (Year 2).',
          'Training in bare-metal C, assembly fundamentals, digital electronics, signal conditioning, and sensor instrumentation.',
          'Completed structured embedded systems modules covering Raspberry Pi Pico / Pico W, ESP32, TinkerCAD circuit simulation, ADC/DAC, and IoT web servers.',
        ],
      },
      {
        id: 'approach',
        label: 'Engineering Approach',
        title: 'Build Systems That Solve Real-World Problems',
        points: [
          'Start from first principles: physics, datasheets, memory/power budgets, and signal integrity.',
          'Bridge low-level hardware (microcontrollers, ultrasonic transducers, op-amps, RFID, OLEDs) with dependable user-facing software.',
          'Learn iteratively by prototyping, documenting weekly experiments, and sharing open repositories.',
        ],
      },
      {
        id: 'ambition',
        label: 'Long-Term Vision',
        title: 'Intelligent Hardware & Practical Engineering',
        points: [
          'Deploy lightweight AI/ML inference on edge microcontrollers for autonomous sensing and control.',
          'Design custom PCBs and parametric 3D-printed mechanical enclosures for field-ready prototypes.',
          'Contribute to Kenya’s student and hardware innovation ecosystem through UNMTA leadership and open collaboration.',
        ],
      },
    ],
    technicalInterests: [
      'Embedded Systems & Microcontrollers',
      'Artificial Intelligence & Machine Learning',
      'Robotics & Automation',
      'Instrumentation & Control Systems',
      'Electronics & PCB Design',
      'Mechanical & 3D Design',
      'Software & Web Development',
      'Linux & Open-Source Technologies',
    ],
    stackGroups: [
      {
        group: 'Embedded & Hardware',
        items: ['ESP32 / ESP32-C3', 'Raspberry Pi Pico / Pico W', 'Arduino', 'MicroPython', 'CircuitPython', 'C / C++', 'ESP-IDF (Learning)', 'FreeRTOS (Learning)'],
      },
      {
        group: 'Software, Web & Systems',
        items: ['TypeScript', 'React & Vite', 'Node.js & Express', 'PostgreSQL & Prisma', 'Rust (Actix / TCP / CLI)', 'Python', 'Kotlin (Android)', 'Tailwind CSS'],
      },
      {
        group: 'CAD, Simulation & OS',
        items: ['OpenSCAD', 'FreeCAD', 'TinkerCAD', '3D Printing (STL)', 'Linux (Ubuntu / Parrot OS)', 'Git & GitHub', 'Docker'],
      },
    ],
  },

  contact: {
    email: 'zaccmunuhe7@gmail.com',
    phone: '+254798581825',
    // Configure WhatsApp E.164 digits without '+' (e.g., '2547XXXXXXXX') to activate click-to-chat.
    whatsappNumber: '254798581825',
    headline: 'Let’s collaborate on embedded hardware, software engineering, or technical research.',
    subtext:
      'Open to engineering internships, student innovation collaborations, robotics & IoT prototyping, and full-stack software projects in Nairobi and globally.',
    // Optional Formspree/Web3Forms endpoint; leave blank to route via email client / copyable structured inquiry.
    formEndpoint: '',
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/ZaccyDreamer',
      handle: '@ZaccyDreamer',
      configured: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/zacc-munuhe-ab4509388',
      handle: 'Zacc Munuhe',
      configured: true,
    },
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:zaccmunuhe7@gmail.com',
      handle: 'zaccmunuhe7@gmail.com',
      configured: true,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: null,
      handle: 'Configure whatsappNumber in portfolioConfig.ts',
      configured: false,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/zaccydreamer/',
      handle: '@zaccydreamer',
      configured: true,
    },
    {
      id: 'twitter',
      label: 'X (Twitter)',
      url: 'https://x.com/zaccy391550',
      handle: '@zaccy391550',
      configured: true,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      url: 'https://www.tiktok.com/@userzaccydreamer?lang=en',
      handle: '@userzaccydreamer',
      configured: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: 'https://www.youtube.com/@zaccmunuhe3633',
      handle: '@zaccmunuhe3633',
      configured: true,
    },
    {
      id: 'telegram',
      label: 'Telegram',
      url: 'http://t.me/Zaccydreamer',
      handle: '@Zaccydreamer',
      configured: true,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/ZaccyDreamer',
      handle: 'ZaccyDreamer',
      configured: true,
    },
  ] as SocialLinkConfig[],

  leadership: {
    organization: 'University of Nairobi Microprocessor Technology Association (UNMTA)',
    currentRole: 'Secretary-General',
    previousRole: 'First-Year Representative',
    summary:
      'Coordinating official communication, documentation, technical programs, hackathons, alumni engagements, and industry visits for University of Nairobi microprocessor and instrumentation students.',
    collaborations: [
      'Afretec',
      'Dell Kenya',
      'Microsoft',
      'Gearbox',
      'IEEE Kenya',
      'Kenya Nuclear Regulatory Authority (KNRA)',
    ],
    highlights: [
      {
        title: 'Secretary-General · UNMTA',
        detail:
          'Lead association administration, official correspondence, documentation, meeting coordination, and external technical partnerships.',
        tag: 'Current Leadership',
      },
      {
        title: 'First-Year Representative · UNMTA',
        detail:
          'Represented incoming microprocessor engineering students, helping bridge peer mentorship and early lab participation.',
        tag: 'Foundational Role',
      },
      {
        title: 'Dell Technologies Industry Event (Chiromo Campus)',
        detail:
          'UNMTA industry engagement at University of Nairobi Chiromo Campus exploring enterprise infrastructure and technical career pathways.',
        tag: 'Industry Engagement',
        externalUrl: 'https://photos.app.goo.gl/1QGaEXQj2vYuKAfb9',
      },
      {
        title: 'Physics Open Day Hackathon & Alumni Connect (KNRA)',
        detail:
          'Student hardware prototyping demonstrations before faculty leadership, plus career & field sessions featuring KNRA alumni.',
        tag: 'Hackathons & Alumni',
        externalUrl: 'https://photos.app.goo.gl/PZJQaCuirMQ6Sjjk8',
      },
    ],
  },

  journeyTimeline: [
    {
      id: 'uon-entry',
      period: 'Year 1 · Academic Foundation (Editable Date)',
      dateEditable: true,
      category: 'Education',
      title: 'Joined University of Nairobi — BSc Microprocessor Technology, Control & Instrumentation',
      organization: 'University of Nairobi · Chiromo / Main Campus',
      summary:
        'Began undergraduate studies focused on microprocessor architecture, electronics, control theory, and instrumentation engineering.',
      highlights: [
        'Started building foundational knowledge in circuit analysis, physics, and structured programming.',
        'Elected First-Year Representative for the University of Nairobi Microprocessor Technology Association (UNMTA).',
      ],
      media: {
        type: 'image',
        src: '/media/uon-campus-view.png',
        caption: 'View across the University of Nairobi campus (from UNMTA repository)',
      },
    },
    {
      id: 'web-rust-foundations',
      period: 'Early Software & Systems (Editable Date)',
      dateEditable: true,
      category: 'AI & Software',
      title: 'From First HTML Pages to Rust Systems & Full-Stack Web Apps',
      organization: 'Self-Directed Engineering · GitHub',
      summary:
        'Progressed from static HTML/CSS sites (simple777, Peniel Prizac Investment) into TypeScript full-stack architectures and low-level Rust network programming.',
      highlights: [
        'Built and deployed Peniel Prizac Investments, UNMTA web platform, and MicroTech Lecture Summarizer.',
        'Explored Rust systems engineering in Local-chat (UDP/TCP P2P LAN mesh chat) and raw HTTP/TCP servers (WEB-SERVERS).',
        'Architected full-stack TypeScript/PostgreSQL apps including CONNECT-ALL-ALUMNI, DreamOpps-Intelligence, and UoN-EOMS.',
      ],
      projectRepoUrl: 'https://github.com/ZaccyDreamer/CONNECT-ALL-ALUMNI',
    },
    {
      id: 'afretec-embedded',
      period: 'Year 2 · Embedded Systems Training (2026)',
      dateEditable: false,
      category: 'Embedded',
      title: 'Afretec / Gearbox–Europlacer Embedded Systems Training',
      organization: 'University of Nairobi / Gearbox–Europlacer',
      summary:
        'Structured weekly hardware-software progression covering C/Assembly, TinkerCAD circuit simulation, Raspberry Pi Pico, Pico W Wi-Fi web servers, ADC/DAC, Arduino IDE, and ESP-IDF.',
      highlights: [
        'Documented weekly engineering logs and builds in the Embedded-systems repository.',
        'Built networked Raspberry Pi Pico W prototypes in smart classroom and home bench environments.',
        'Explored ESP32-C3 rotary encoder + SSD1306 OLED UI systems in MicroPython.',
      ],
      projectRepoUrl: 'https://github.com/ZaccyDreamer/Embedded-systems',
      projectLiveUrl: 'https://embedded-systems-nine.vercel.app',
      media: {
        type: 'video',
        src: 'https://raw.githubusercontent.com/ZaccyDreamer/Embedded-systems/main/vid1.mp4',
        caption: 'Raspberry Pi Pico W embedded lab prototype demonstration',
      },
    },
    {
      id: 'tomography-and-cad',
      period: 'Year 2 · Prototyping & CAD (2026)',
      dateEditable: false,
      category: 'CAD & Hardware',
      title: 'Acoustic Tomography Array, GreenSense & OpenSCAD 3D Enclosures',
      organization: 'Independent Hardware & CAD Lab',
      summary:
        'Combined ultrasonic Time-of-Flight physics, LM358 analog op-amp signal conditioning, distributed Pico W / ESP32 nodes, and parametric OpenSCAD enclosures.',
      highlights: [
        'Developed GreenSense Pro RT (500ms ultrasonic temperature telemetry) and the Spatiotemporal Acoustic Tomography Array guide (ESP32 AP + 4 Pico W nodes + Algebraic Reconstruction Technique).',
        'Authored parametric OpenSCAD hardware casings for Raspberry Pi 4 and Raspberry Pi 5 alongside staircase geometry exports (.stl).',
        'Prototyped Smart Parking (ultrasonic + RFID) and servo-scanning radar concepts.',
      ],
      projectRepoUrl: 'https://github.com/ZaccyDreamer/open-scad-general',
    },
    {
      id: 'unmta-sec-gen',
      period: 'Year 2 · Student Leadership (Current)',
      dateEditable: true,
      category: 'Leadership',
      title: 'Serving as Secretary-General of UNMTA',
      organization: 'University of Nairobi Microprocessor Technology Association',
      summary:
        'Stepped up from First-Year Representative to Secretary-General, driving association governance, digital presence, industry linkages, and technical events.',
      highlights: [
        'Built and deployed the official UNMTA static web portal (unmta.vercel.app).',
        'Coordinated engagements with Dell Kenya, KNRA (Alumni Connect), and Physics Open Day hackathons.',
        'Supporting peer mentorship across first- and second-year microprocessor engineering cohorts.',
      ],
      projectRepoUrl: 'https://github.com/ZaccyDreamer/UNMTA',
      projectLiveUrl: 'https://unmta.vercel.app',
      media: {
        type: 'image',
        src: '/media/unmta-alumni-talk.jpg',
        caption: 'UNMTA alumni and student technical discussion session',
      },
    },
    {
      id: 'ai-mobile-future',
      period: 'Present & Forward Horizon',
      dateEditable: true,
      category: 'Ambition',
      title: 'Edge AI, Custom PCBs & Autonomous Control Systems',
      organization: 'ZaccTech / Future Engineering Roadmap',
      summary:
        'Expanding into TinyML / embedded AI, Android system utilities (DreamShield DNS VPN), automated notification agents, and custom PCB fabrication.',
      highlights: [
        'Deploy real-time machine learning inference on microcontroller hardware envelopes.',
        'Complete custom KiCad/PCB revisions for sensor arrays and robotics controllers.',
        'Bridge academic control systems theory with deployable East African engineering products.',
      ],
      projectRepoUrl: 'https://github.com/ZaccyDreamer/DreamShield',
    },
  ] as JourneyMilestone[],

  mediaGallery: [
    {
      id: 'pico-lab-video',
      title: 'Raspberry Pi Pico W Lab Bench Demo',
      category: 'Hardware & Prototypes',
      type: 'video',
      src: 'https://raw.githubusercontent.com/ZaccyDreamer/Embedded-systems/main/vid1.mp4',
      caption: 'Raspberry Pi Pico W Wi-Fi and hardware interfacing demonstration from Week 5 Embedded Systems logs.',
      sourceRepo: 'Embedded-systems',
      dateLabel: '2026',
    },
    {
      id: 'pico-classroom-video',
      title: 'Smart Classroom Pico W Prototype Run',
      category: 'Engineering Experiments',
      type: 'video',
      src: 'https://raw.githubusercontent.com/ZaccyDreamer/Embedded-systems/main/pico%20projects%20at%20smart%20classroom/WhatsApp%20Video%202026-04-13%20at%2019.14.56.mp4',
      caption: 'Live circuit testing in the University smart classroom environment.',
      sourceRepo: 'Embedded-systems',
      dateLabel: '2026',
    },
    {
      id: 'pico-diagram-1',
      title: 'Raspberry Pi Pico Hardware Pinout & Architecture',
      category: 'Hardware & Prototypes',
      type: 'image',
      src: '/media/pico.png',
      caption: 'RP2040 microcontroller platform reference used during Week 4 embedded training.',
      sourceRepo: 'Embedded-systems',
      dateLabel: '2026',
    },
    {
      id: 'tinkercad-sim',
      title: 'TinkerCAD Circuit Simulation Environment',
      category: 'Engineering Experiments',
      type: 'image',
      src: '/media/tinker.png',
      caption: 'Virtual GPIO and microcontroller logic verification prior to physical breadboard assembly.',
      sourceRepo: 'Embedded-systems',
      dateLabel: '2026',
    },
    {
      id: 'unmta-alumni',
      title: 'UNMTA Alumni & Student Technical Session',
      category: 'University & UNMTA',
      type: 'image',
      src: '/media/unmta-alumni-talk.jpg',
      caption: 'Students and alumni exchanging industry and academic insights during a UNMTA campus session.',
      sourceRepo: 'UNMTA',
      dateLabel: 'UoN',
    },
    {
      id: 'unmta-pet-feeder',
      title: 'Student Automatic Dispenser Prototype',
      category: 'Hardware & Prototypes',
      type: 'image',
      src: '/media/unmta-technical-project.jpg',
      caption: 'Microcontroller-driven automatic pet feeding prototype showcased with UNMTA.',
      sourceRepo: 'UNMTA',
      dateLabel: 'UoN',
    },
    {
      id: 'unmta-light-controller',
      title: 'Switching & Light Controller Build',
      category: 'Hardware & Prototypes',
      type: 'image',
      src: '/media/unmta-light-controller.jpg',
      caption: 'Student-built switching and illumination control prototype.',
      sourceRepo: 'UNMTA',
      dateLabel: 'UoN',
    },
    {
      id: 'unmta-community',
      title: 'UNMTA Campus Community Meetup',
      category: 'University & UNMTA',
      type: 'image',
      src: '/media/unmta-community.jpg',
      caption: 'UNMTA students collaborating outdoors on campus.',
      sourceRepo: 'UNMTA',
      dateLabel: 'UoN',
    },
    {
      id: 'uon-premise',
      title: 'University of Nairobi Main Campus',
      category: 'University & UNMTA',
      type: 'image',
      src: '/media/uon-main-premise.jpeg',
      caption: 'University of Nairobi campus grounds.',
      sourceRepo: 'UNMTA',
      dateLabel: 'UoN',
    },
    {
      id: 'bench-photo-1',
      title: 'Pico W Smart Classroom Hardware Setup',
      category: 'Behind the Scenes',
      type: 'image',
      src: '/media/smart-classroom-img1.jpeg',
      caption: 'Breadboard wiring and Pico W testing during smart classroom session.',
      sourceRepo: 'Embedded-systems',
      dateLabel: '2026',
    },
    {
      id: 'placeholder-pcb',
      title: 'Custom PCB Layout & Schematics (Upload Slot)',
      category: 'CAD & 3D Modelling',
      type: 'placeholder',
      caption: 'Placeholder for KiCad / EasyEDA schematic exports and fabricated PCB photographs. Add file in public/media/ and update portfolioConfig.ts.',
    },
    {
      id: 'placeholder-freecad',
      title: 'FreeCAD & 3D-Printed Enclosure Photos (Upload Slot)',
      category: 'CAD & 3D Modelling',
      type: 'placeholder',
      caption: 'Placeholder for physical 3D-printed Raspberry Pi & sensor housing photographs. Add file in public/media/ and update portfolioConfig.ts.',
    },
  ] as MediaAssetItem[],
};
