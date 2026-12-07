export type ProjectFilterGroup = 'UI/UX & Web' | 'Branding & Graphic';
export type JournalTopic = 'Process' | 'Studio' | 'Web' | 'Identity';

export interface ProjectGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: '3/2' | '4/3' | '16/10' | '4/5' | '1/1' | 'auto';
}

export interface ProjectStory {
  brief: string;
  approach: string;
  whatWasMade: string;
  outcome: string;
}

export interface ProjectLiveLink {
  label: string;
  url: string;
}

export interface ProjectVideo {
  id: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  poster: string;
  ariaLabel: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  filterGroup: ProjectFilterGroup;
  year?: string;
  tagline: string;
  summary: string;
  client: string;
  role: string;
  tools: string;
  services: string[];
  liveLinks?: ProjectLiveLink[];
  videos?: ProjectVideo[];
  coverImage: string;
  coverAlt: string;
  gallery: ProjectGalleryItem[];
  story: ProjectStory;
}

export interface JournalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  quote?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface JournalPost {
  slug: string;
  title: string;
  date: string;
  topic: JournalTopic;
  readTime: string;
  isLatest?: boolean;
  excerpt: string;
  coverImage: string;
  sections: JournalSection[];
}

export const siteConfig = {
  brandName: 'Atrangi',
  designerName: 'Purva Randive',
  designerRole: 'UI/UX Design student · Mumbai',
  timeZone: 'Asia/Kolkata',
  email: 'purvarandive368@gmail.com',
  studioLink: {
    label: 'crafxstudio.com',
    url: 'https://www.crafxstudio.com/',
  },
  copyright: '© 2026 Atrangi',
  officeHours: {
    openHour: 9,
    closeHour: 18,
    openText: 'In the studio, replies within a few hours',
    closedText: 'Out of the studio, replies next working morning',
    contactNote: 'Weekdays 9 to 6 IST. Briefs sent at night are read the next morning.',
  },
  workIntro:
    'Selected UI/UX design, web development, branding, and graphic design case studies.',
  journalIntro:
    'Short essays on print, digital craft, independent practice, and designing work that holds up over time.',
  newsletter: {
    label: 'The letter',
    copy: 'One short letter when a new post is up, about once a month.',
    placeholder: 'Your email',
    cta: 'Subscribe',
  },
};

export const projects: Project[] = [
  {
    slug: 'crafx-store',
    title: 'Crafx Store',
    category: 'UI/UX Design, Web, Shopify',
    filterGroup: 'UI/UX & Web',
    tagline: 'Single-page merch store on Shopify',
    summary:
      'A single-page merch store for Crafx Studio. I took it from research and wireframes to a launched Shopify store.',
    client: 'Crafx Studio',
    role: 'UI/UX Designer',
    tools: 'Figma & Codex',
    services: ['UI/UX Design', 'Web', 'Shopify'],
    liveLinks: [
      { label: 'View Live Website', url: 'https://store.crafxstudio.com/' },
    ],
    coverImage: '/assets/projects/crafx-store-cover.png',
    coverAlt: 'Crafx Store hero laptop mockup showcasing studio merch and gold X emblem',
    gallery: [
      {
        id: 'crafx-store-hero',
        src: '/assets/projects/crafx-store-cover.png',
        alt: 'Crafx Store hero showcase',
        caption: 'Crafx Store — Hero presentation and storefront overview.',
        aspect: '3/2',
      },
      {
        id: 'crafx-store-full',
        src: '/assets/projects/crafx-store-full.png',
        alt: 'Crafx Store full UI/UX case study',
        caption: 'Crafx Store — Complete case study (research, persona, IA, wireframes, UI & Shopify setup).',
        aspect: 'auto',
      },
    ],
    story: {
      brief:
        'Crafx Studio wanted its everyday objects (tee, cap, notebook, and canvas tote) to feel as considered and calm as its client work—built into a single-page merch store that lets creators order in a few taps.',
      approach:
        'Researched competing merch stores to uncover buyer drop-offs, defined the target creator persona and ordering flow, and designed a sleek monochrome-and-gold storefront where products open in a modal and the bag slides in from the side.',
      whatWasMade:
        'Competitor research, user persona, information architecture, user flows, low-fidelity wireframes, high-fidelity UI, and full Shopify backend configuration for products, variants, bag drawer, and secure checkout.',
      outcome:
        'Launched a cohesive, studio-grade Shopify merch store with a fast single-page browsing experience and a simple custom-order enquiry flow.',
    },
  },
  {
    slug: 'groupe-dev-company-profile',
    title: 'Groupe Dev – Company Profile',
    category: 'Website Redesign, Company Profile',
    filterGroup: 'UI/UX & Web',
    year: '2026',
    tagline: 'Official company profile website for Groupe Dev',
    summary:
      'Transformed Groupe Dev’s conventional 24-slide company profile into a modern, animated company profile website showcasing 20+ years of leadership, 17 showrooms across 5 DRC towns, and its multi-brand retail group.',
    client: 'Groupe Dev & Partenaires',
    role: 'UI/UX Design Intern at Crafx',
    tools: 'Figma & Antigravity',
    services: ['Website Redesign', 'UI/UX', 'Company Profile'],
    liveLinks: [
      {
        label: 'Company Profile Website',
        url: 'https://groupe-dev-staging.vercel.app/',
      },
      {
        label: 'Group Company Website',
        url: 'https://groupe-dev-website.vercel.app/index.html',
      },
    ],
    coverImage: '/assets/projects/groupe-dev-company-profile-cover.png',
    coverAlt:
      'Groupe Dev Company Profile hero laptop mockup on concrete pedestal displaying solar and multi-brand overview',
    gallery: [
      {
        id: 'groupe-dev-profile-hero',
        src: '/assets/projects/groupe-dev-company-profile-cover.png',
        alt: 'Groupe Dev Company Profile hero showcase',
        caption: 'Groupe Dev – Company Profile — Hero presentation and visual direction.',
        aspect: '3/2',
      },
      {
        id: 'groupe-dev-profile-full',
        src: '/assets/projects/groupe-dev-profile-full.png',
        alt: 'Groupe Dev Company Profile full case study',
        caption:
          'Groupe Dev – Company Profile — Complete case study (empathise, pain points, IA, Space Grotesk & Plus Jakarta Sans system, wireframes & final visuals).',
        aspect: 'auto',
      },
    ],
    story: {
      brief:
        'Turn Groupe Dev’s 24-slide corporate company profile into a clear, premium, easy-to-browse digital profile highlighting its chairman, leadership team, 17 showrooms across 5 Congolese towns, and six core retail brands.',
      approach:
        'Audited existing website pain points—outdated content (42%), unclear brand presentation (33%), and hard-to-use showroom contacts (25%)—then crafted a structured Space Grotesk & Plus Jakarta Sans visual language with primary orange (#E85D24) and dark slate (#0B111E) contrast.',
      whatWasMade:
        'Content and legacy website audit, information architecture, sitemap, responsive wireframes, high-fidelity UI, animated brand marquee, interactive showroom directory, and live deployment.',
      outcome:
        'Launched a cohesive, live company profile website that communicates the group’s scale and makes every division and showroom effortless to explore.',
    },
  },
  {
    slug: 'groupe-dev-website',
    title: 'Groupe Dev – Website',
    category: 'Website Redesign, UI/UX',
    filterGroup: 'UI/UX & Web',
    year: '2026',
    tagline: 'Multi-brand corporate website redesign',
    summary:
      'A full multi-brand website redesign for a DRC-based solar and retail group—replacing a plain, outdated site with an animated digital platform featuring dedicated brand pages and showroom discovery.',
    client: 'Groupe Dev & Partenaires',
    role: 'UI/UX Design Intern',
    tools: 'Figma & Antigravity',
    services: ['Website Redesign', 'UI/UX', 'Web Design'],
    liveLinks: [
      {
        label: 'Company Profile Website',
        url: 'https://groupe-dev-staging.vercel.app/',
      },
      {
        label: 'Group Company Website',
        url: 'https://groupe-dev-website.vercel.app/index.html',
      },
    ],
    coverImage: '/assets/projects/groupe-dev-website-cover.png',
    coverAlt:
      'Groupe Dev Website hero laptop mockup with glowing orange keyboard showing solar energy showcase',
    gallery: [
      {
        id: 'groupe-dev-website-hero',
        src: '/assets/projects/groupe-dev-website-cover.png',
        alt: 'Groupe Dev Website hero showcase',
        caption: 'Groupe Dev – Website — Hero presentation and dark editorial staging.',
        aspect: '3/2',
      },
      {
        id: 'groupe-dev-website-full',
        src: '/assets/projects/groupe-dev-full.png',
        alt: 'Groupe Dev Website Redesign full case study',
        caption:
          'Groupe Dev – Website — Complete case study (six-step design process, full brand dropdown IA, Host Grotesk & Geist system, home screen & individual brand pages).',
        aspect: 'auto',
      },
    ],
    story: {
      brief:
        'Redesign Groupe Dev’s outdated multi-brand website—which lacked clear CTAs, mixed French and English navigation labels, and displayed inconsistent brand visuals—into a flagship digital stage matching the company’s leadership in the DRC.',
      approach:
        'Worked through a six-step process (Brand Discovery, Pain Points, Information Architecture, Home Page Wireframe, Design Reference, Final Visual) using Host Grotesk and Geist typography with bold dark surfaces and clean brand-level navigation.',
      whatWasMade:
        'Full site information architecture across all brand divisions (DEV Solaire, Electronics, Home, Mobilier, Office & Stationery, Mode), home screen redesign, individual brand pages, interactive map & showroom search, and animated web build.',
      outcome:
        'Unified five brands, one corporate story, and every showroom into a single modern, high-trust website experience.',
    },
  },
  {
    slug: 'fanpick',
    title: 'FanPick',
    category: 'Web Design, Branding',
    filterGroup: 'UI/UX & Web',
    tagline: 'Multi-creator merchandise platform',
    summary:
      'A merchandise platform that brings products from many creators into one place, with shop, creator and sale views and a creator onboarding flow.',
    client: 'FanPick',
    role: 'Concept, UX, UI and front-end development',
    tools: 'HTML, CSS, JavaScript',
    services: ['Web Design', 'Branding', 'Front-end Development'],
    coverImage: '/assets/projects/fanpick-cover.png',
    coverAlt: 'FanPick hero laptop mockup displaying creator merchandise storefront on monochrome rock',
    gallery: [
      {
        id: 'fanpick-hero',
        src: '/assets/projects/fanpick-cover.png',
        alt: 'FanPick hero showcase',
        caption: 'FanPick — Hero storefront presentation.',
        aspect: '3/2',
      },
      {
        id: 'fanpick-full',
        src: '/assets/projects/fanpick-full.png',
        alt: 'FanPick full web design and branding case study',
        caption: 'FanPick — Complete case study (ecosystem, IA, customer & creator flows, wireframes & final visuals).',
        aspect: 'auto',
      },
    ],
    story: {
      brief:
        'Create one unified shopping destination where fans can browse merchandise from multiple creators by category, creator, or sale without hopping between separate stores, while giving emerging creators a simple onboarding path.',
      approach:
        'Designed a high-contrast, product-first visual identity in pure black, white, and red accents, mapped dual user flows for shoppers and onboarding creators, and built responsive pages directly in clean HTML, CSS, and JavaScript.',
      whatWasMade:
        'Platform ecosystem & information architecture, dual customer and creator user flows, wireframes, bold brand presentation, working Home, Shop, Creators, and Sale views, product pages, and the 4-step "Join FanPick" creator onboarding flow.',
      outcome:
        'Delivered a responsive front-end commerce platform connecting creator influence and fan discovery inside one cohesive storefront.',
    },
  },
  {
    slug: 'artbild-studio',
    title: 'ArtBild Studio',
    category: 'Website Design, UI/UX',
    filterGroup: 'UI/UX & Web',
    year: '2026',
    tagline: 'Bilingual EN/DE event agency website',
    summary:
      'A bilingual (English/German) one-page website for a Germany-based event agency across Stuttgart, Berlin, Munich, and Hamburg—built to show production quality and convert visitors into event enquiries.',
    client: 'ArtBild Studio',
    role: 'UI/UX Designer & Web Developer',
    tools: 'Figma, CMS & Vercel',
    services: ['Website Design', 'UI/UX', 'Responsive Development'],
    liveLinks: [
      { label: 'View Live Website', url: 'https://artbild-studio.vercel.app/' },
    ],
    coverImage: '/assets/projects/artbild-cover.png',
    coverAlt: 'ArtBild Studio hero laptop mockup with warm orange glow displaying We Create Events People Remember',
    gallery: [
      {
        id: 'artbild-hero',
        src: '/assets/projects/artbild-cover.png',
        alt: 'ArtBild Studio hero showcase',
        caption: 'ArtBild Studio — Hero presentation and visual language.',
        aspect: '3/2',
      },
      {
        id: 'artbild-full',
        src: '/assets/projects/artbild-full.png',
        alt: 'ArtBild Studio full website case study',
        caption: 'ArtBild Studio — Complete case study (process, Space Grotesk visual language, mid-fidelity wireframes, full bilingual EN/DE screens).',
        aspect: 'auto',
      },
    ],
    story: {
      brief:
        'ArtBild Studio produces conferences, trade shows, product launches, and workshops across Germany. Because live events cannot be experienced online, the website needed to communicate production quality immediately and guide visitors cleanly toward an event enquiry.',
      approach:
        'Followed a five-stage process (Discover, Define, Design, Develop, Deliver), establishing a dark editorial palette with bold #D4621A orange highlights, Space Grotesk typography, and nine structured sections in both English and German.',
      whatWasMade:
        'Client & market research, website flow and information architecture, mid-fidelity wireframes, high-fidelity bilingual (EN/DE) responsive UI across desktop, tablet, and mobile, CMS interactions, and live deployment on Vercel.',
      outcome:
        'Published a fast, bilingual one-page agency flagship live on Vercel with a clear path from the opening hero to the "Start your event" enquiry form.',
    },
  },
  {
    slug: 'graphic-design',
    title: 'Graphic Design',
    category: 'Graphic Design, Branding',
    filterGroup: 'Branding & Graphic',
    year: '2026',
    tagline: 'Internship graphic work at Crafx Studio, Mumbai',
    summary:
      'Internship graphic design work at Crafx Studio, Mumbai—spanning Arkannect event photo booths, Optellix static posts & carousels, Soigne Salon and FanPick logo design, Flash a Fact kids cards (11–20), a custom Snake & Ladder birthday layout, and Ekotek AI product videos.',
    client: 'Crafx Studio, Mumbai',
    role: 'UI/UX & Graphic Design Intern',
    tools: 'Illustrator, Premiere Pro, Photoshop, After Effects',
    services: ['Logo Design', 'Posters & Cards', 'Mockups & Video Editing'],
    coverImage: '/assets/projects/graphic-design-cover.png',
    coverAlt:
      'Graphic Design Internship Work cover page — Creative Presentation from Crafx Studio, Mumbai',
    gallery: [
      {
        id: 'graphic-design-hero',
        src: '/assets/projects/graphic-design-cover.png',
        alt: 'Graphic Design Internship Work cover page',
        caption: 'Graphic Design — Internship Work creative presentation cover.',
        aspect: '3/2',
      },
      {
        id: 'graphic-design-full',
        src: '/assets/projects/graphic-design-full.png',
        alt: 'Graphic Design Internship Work full case study presentation',
        caption:
          'Graphic Design — Complete presentation (Arkannect, Optellix, Birthday Layout, Flash a Fact, Soigne Salon, FanPick logos & Ekotek AI product videos).',
        aspect: 'auto',
      },
    ],
    story: {
      brief:
        'Contribute graphic design, brand identity, print collateral, and short-form AI product video work across seven client and studio briefs during an internship at Crafx Studio in Mumbai.',
      approach:
        'Matched each brand’s voice across print and digital formats—from geometric logo breakdowns and moodboards to crisp technical social carousels, playful educational cards, and scripted cinematic AI product reels.',
      whatWasMade:
        'Arkannect photo booth designs, Optellix static posts & carousels, Parker Patel Snake & Ladder birthday framed layout, Flash a Fact cards 11–20, Soigne Salon & FanPick logo concepts, RV Hygiene identity, and Ekotek Pro One 3600 & Magic Bulb AI product videos.',
      outcome:
        'Delivered a versatile cross-discipline graphic portfolio spanning logos, event print, social campaigns, educational card systems, and motion production.',
    },
    videos: [
      {
        id: 'ekotek-pro-one-3600',
        label: 'Ekotek Pro One 3600',
        title: 'AI Product Video',
        caption:
          'An AI-generated product film for the Ekotek Pro One 3600 inverter, created from product photos through scripting, image and video prompts, and a final edit in After Effects.',
        src: '/assets/projects/pro-one-3600.mp4',
        poster: '/assets/projects/pro-one-3600-poster.jpg',
        ariaLabel: 'Ekotek Pro One 3600 AI product video',
      },
      {
        id: 'ekotek-magic-bulb',
        label: 'Ekotek Magic Bulb',
        title: 'AI Product Video',
        caption:
          'An AI-generated product film for the Ekotek Magic Bulb, a rechargeable emergency bulb, made from product photos through scripting, image and video prompts, and a final edit in After Effects.',
        src: '/assets/projects/ekotek-magic-bulb.mp4',
        poster: '/assets/projects/ekotek-magic-bulb-poster.jpg',
        ariaLabel: 'Ekotek Magic Bulb AI product video',
      },
    ],
  },
  {
    slug: 'crafx-network',
    title: 'Crafx Network',
    category: 'UX Design, Web Platform, Marketplace',
    filterGroup: 'UI/UX & Web',
    tagline: 'Certified creative marketplace UX',
    summary:
      'A creative marketplace from Crafx Studio where brands hire certified designers or run design contests, and designers get discovered. I designed the UX: research, personas, user flows and information architecture.',
    client: 'Crafx Studio',
    role: 'UX Designer',
    tools: 'Figma',
    services: [
      'UX Research',
      'Personas',
      'User Flows',
      'Information Architecture',
    ],
    coverImage: '/assets/projects/crafx-network-cover.png',
    coverAlt:
      'Crafx Network hero showcase featuring the CRAFX NETWORK logo and laptop presentation',
    gallery: [
      {
        id: 'crafx-network-hero',
        src: '/assets/projects/crafx-network-cover.png',
        alt: 'Crafx Network hero showcase',
        caption: 'Crafx Network — UX case study cover presentation.',
        aspect: '3/2',
      },
      {
        id: 'crafx-network-full',
        src: '/assets/projects/crafx-network-full.png',
        alt: 'Crafx Network full UX case study',
        caption:
          'Crafx Network — Complete UX case study (concept, goals, personas, three user flows & information architecture).',
        aspect: 'auto',
      },
    ],
    story: {
      brief:
        'Crafx Network is a creative marketplace from Crafx Studio built around four core verbs: Learn. Create. Get Certified. Get Discovered. It gives Crafx Academy graduates a curated platform to be discovered through certified work, while giving brands two clear ways to collaborate: hire a certified designer directly or start a design contest.',
      approach:
        'Focused strictly on UX strategy and architecture: defined trust-first marketplace goals, mapped two primary user personas—Aarav Mehta (founder of an early-stage brand) and Riya Kulkarni (Crafx Certified design freelancer)—and structured a single post-sign-up role choice that splits cleanly into connected client and designer experiences.',
      whatWasMade:
        'UX research, marketplace goals, two detailed user personas (brand founder and certified design freelancer), three end-to-end user flows (client hires a designer, client starts a design contest, designer creates an account), and the complete dual-role information architecture covering client discovery, hiring, contests, dashboards, and designer certification and onboarding.',
      outcome:
        'Delivered a clear, guided marketplace UX blueprint in Figma that removes decision friction for brands seeking vetted talent and establishes a transparent certification-to-discovery path for emerging designers.',
    },
  },
];

export const aboutContent = {
  nameLines: ['PURVA', 'RANDIVE'] as const,
  subtitle: 'UI/UX AND GRAPHIC DESIGNER',
  indexLinks: [
    { id: 'about', label: 'About', to: '#about' },
    { id: 'work', label: 'Work', to: '/work' },
    { id: 'logbook', label: 'Logbook', to: '/logbook' },
    { id: 'takeaway', label: 'Takeaway', to: '/takeaway' },
  ] as const,
  portrait: {
    src: '/assets/about/about-portrait.webp',
    alt: 'Portrait of Purva Randive',
    width: 1024,
    height: 915,
  },
  intro: {
    label: '(About)',
    heading:
      'Designing clean interfaces and bold visuals, from the first sketch to the final screen.',
    paragraphs: [
      'Purva Randive is a UI/UX and graphic designer based in Mumbai. She is a third-year B.Des student in User Experience Design (2024–2028) and spent 3 months as a UI/UX and graphic design intern at Crafx Studio.',
      'During the internship she worked on websites, logos, social posts, print layouts and AI product videos for real clients, taking projects from research and wireframes to launch.',
    ],
    meta: [
      { label: 'Studying since', value: '2024' },
      { label: 'Internship', value: 'Crafx Studio, 3 months' },
      { label: 'Based in', value: 'Mumbai' },
    ],
  },
  stats: {
    label: '(Stats)',
    items: [
      { value: '03', label: 'Months at Crafx Studio' },
      { value: 'XX', label: 'Projects worked on' },
      { value: 'XX', label: 'Digital experiences' },
      { value: '∞', label: 'Things learned' },
    ],
  },
  areasOfWork: {
    label: '(What I worked on)',
    heading: 'Different projects. One growing design process.',
    items: [
      {
        number: '01',
        title: 'UI/UX Design',
        description:
          'Designing digital experiences with a focus on usability, interaction, and visual clarity.',
        selectedWork: 'Crafx Store, Crafx Academy, Crafx Marketplace.',
      },
      {
        number: '02',
        title: 'Graphic & Visual Design',
        description:
          'Exploring visual communication through branding, social media creatives, and product visuals.',
        selectedWork: 'Branding, social media, product design.',
      },
      {
        number: '03',
        title: 'Website & Development',
        description:
          'Bringing digital designs to life through website design, frontend development, and Shopify.',
        selectedWork: 'Website projects, Shopify, frontend.',
      },
    ],
  },
  approach: {
    label: '(My approach)',
    heading: 'Learning to think beyond the screen.',
    steps: [
      {
        step: '01',
        title: 'Understand the brief',
        summary:
          'Every project begins with understanding its purpose, audience, and the problem it needs to solve.',
        progress: 0.34,
      },
      {
        step: '02',
        title: 'Explore and create',
        summary:
          'I explore different ideas, visual directions, and design possibilities before refining the solution.',
        progress: 0.68,
      },
      {
        step: '03',
        title: 'Refine and deliver',
        summary:
          'I bring the chosen direction together, refine the details, and prepare the design for its intended use.',
        progress: 1.0,
      },
    ],
  },
  experience: {
    label: '(Experience)',
    heading: 'Three months that changed how I approach design.',
    role: 'UI/UX & Graphic Design Intern',
    company: 'Crafx Studio · Mumbai',
    duration: 'September – November 2026',
    timelineTicks: ['Sep 2026', 'Oct 2026', 'Nov 2026'],
    description:
      'Worked across UI/UX, website design, branding, and graphic design projects. Explored how design decisions translate into real-world digital experiences while developing my creative and technical skills.',
  },
  closing: {
    label: "(What's next)",
    heading: 'Still curious. Still creating.',
    paragraph:
      'My internship at Crafx Studio was an important step in my journey as a designer. It gave me the opportunity to explore, experiment, and understand what it takes to turn ideas into meaningful experiences.',
    punchline: "And I'm just getting started.",
  },
};

export const journalPosts: JournalPost[] = [
  {
    slug: 'why-every-brief-starts-with-the-shelf',
    title: 'Why every brief I take starts with the shelf',
    date: 'Nov 4, 2026',
    topic: 'Process',
    readTime: '4 min',
    isLatest: true,
    excerpt:
      'Before opening a single canvas or writing a line of CSS, looking at the real environment where work will live saves weeks of polite guesswork.',
    coverImage: '/assets/journal/post-01.svg',
    sections: [
      {
        id: 'context-first',
        heading: 'Look at the neighbors first',
        paragraphs: [
          'Most design decks begin in a vacuum: a clean white artboard, a centered wordmark, and generous margins that never exist in the wild. In reality, a coffee bag sits shoulder to shoulder with forty other bags under fluorescent grocery lighting, and a website opens inside a crowded row of browser tabs.',
          'Starting with the shelf means photographing the real context before sketching. It exposes clichés immediately—every brand in the category using the same serif, the same muted beige, or the same oversized hero headline.',
        ],
        quote:
          'Originality rarely comes from trying to be eccentric. It comes from noticing what everyone else repeated without thinking.',
      },
      {
        id: 'measuring-restraint',
        heading: 'Measuring restraint against noise',
        paragraphs: [
          'When a shelf or a market is loud, quietness becomes a structural advantage. Conversely, when every competitor hides behind sterile corporate gradients, tactile typography and crisp contrast stand out immediately.',
        ],
        table: {
          headers: ['Environment', 'Common default', 'Deliberate counterweight'],
          rows: [
            ['Retail packaging', 'Decorative illustrations & scripts', 'Bold batch typography on raw stock'],
            ['Studio websites', 'Heavy scroll-jacking & 3D bloat', 'Fast single-screen hierarchy & real copy'],
            ['Editorial print', 'Overcrowded multi-font spreads', 'Strict baseline grid & generous margins'],
          ],
        },
      },
      {
        id: 'closing-habit',
        heading: 'Keep a physical reference table',
        paragraphs: [
          'At the end of every kickoff week, I pin three real-world artifacts beside the monitor—a receipt, a book spine, or a hardware manual. Whenever a layout starts feeling artificial, comparing it against something built for real utility brings it straight back into focus.',
        ],
      },
    ],
  },
  {
    slug: 'a-week-of-press-checks',
    title: 'A week of press checks in the print shop',
    date: 'Oct 18, 2026',
    topic: 'Studio',
    readTime: '4 min',
    excerpt:
      'Notes on ink density, uncoated stock absorption, and why standing beside an offset press still makes you a sharper digital designer.',
    coverImage: '/assets/journal/post-02.svg',
    sections: [
      {
        id: 'on-press',
        heading: 'Screens forgive too much',
        paragraphs: [
          'On a backlit OLED display, subtle greys and hairline rules look effortless. On uncoated 120gsm cotton stock, ink spreads into the fibers and contrast shifts under daylight. Spending three days approving signatures teaches you respect for real contrast.',
          'Every time I return from a press check, my web typography tightens up. You stop inventing six shades of grey when two honest ink values do all the work.',
        ],
      },
      {
        id: 'material-lessons',
        heading: 'Small decisions carry the whole object',
        paragraphs: [
          'Paper weight, binding grain direction, and margin balance are rarely noticed individually, yet together they determine whether someone keeps a book on their desk for ten years.',
        ],
        quote: 'Good production is invisible until you pick the object up and refuse to put it down.',
      },
    ],
  },
  {
    slug: 'building-a-one-screen-portfolio',
    title: 'Building a portfolio that fits on one screen',
    date: 'Sep 30, 2026',
    topic: 'Web',
    readTime: '3 min',
    excerpt:
      'Why locking the homepage to a single viewport forces honest editing and makes browsing eleven projects feel effortless.',
    coverImage: '/assets/journal/post-03.svg',
    sections: [
      {
        id: 'against-endless-scroll',
        heading: 'Editing by constraint',
        paragraphs: [
          'Most studio homepages stretch ten viewports tall—hero, manifesto, logo wall, three-card grid, testimonials, newsletter, and an oversized footer. Visitors skim past ninety percent of it looking for the actual work.',
          'Locking the front door to 100vh eliminates filler. The work occupies the center of the room immediately, while deeper context lives cleanly one click away in Work, About, and Journal.',
        ],
      },
      {
        id: 'tactile-motion',
        heading: 'Motion as spatial memory',
        paragraphs: [
          'A curved horizontal strip gives every project a physical neighbor. Whether you drag with a trackpad, spin the scroll wheel, or tap a tick on the bottom ruler, the transition communicates exactly where you are in the sequence.',
        ],
      },
    ],
  },
  {
    slug: 'redrawing-a-metalworks-mark',
    title: 'What I learned redrawing a metalwork mark',
    date: 'Aug 12, 2026',
    topic: 'Identity',
    readTime: '3 min',
    excerpt:
      'Optical corrections, steel-etching tolerances, and how a 40-year-old geometric monogram taught me to simplify Bezier curves.',
    coverImage: '/assets/journal/post-04.svg',
    sections: [
      {
        id: 'optical-truth',
        heading: 'Geometry lies to the eye',
        paragraphs: [
          'Mathematically equal strokes look uneven the moment diagonals meet verticals. Redrawing a heritage workshop emblem required nudging junctions by fractions of a millimeter so the mark felt steady at both sixteen pixels and two meters tall.',
        ],
      },
      {
        id: 'testing-in-steel',
        heading: 'Etched before approved',
        paragraphs: [
          'Before finalizing the vector artwork, the workshop laser-etched three candidates onto scrap brass plates. Seeing shadows fall inside the grooves settled every debate in five minutes.',
        ],
      },
    ],
  },
  {
    slug: 'the-walk-before-the-first-sketch',
    title: 'The walk before the first sketch',
    date: 'Jul 2, 2026',
    topic: 'Process',
    readTime: '3 min',
    excerpt:
      'Leaving the laptop closed for the first forty minutes of a hard layout problem almost always produces a cleaner architecture.',
    coverImage: '/assets/journal/post-05.svg',
    sections: [
      {
        id: 'stepping-away',
        heading: 'Software invites premature polish',
        paragraphs: [
          'Design tools make it dangerously easy to spend two hours perfecting border radii on the wrong layout. Walking with a pocket notebook forces you to solve hierarchy in three rough boxes before a single pixel gets styled.',
        ],
      },
    ],
  },
  {
    slug: 'teaching-type-to-first-years',
    title: 'Teaching typography to first-year students',
    date: 'May 21, 2026',
    topic: 'Studio',
    readTime: '3 min',
    excerpt:
      'Five weeks of black ink, one grotesque typeface, and zero color—and why constraints unlock better layouts faster than freedom.',
    coverImage: '/assets/journal/post-06.svg',
    sections: [
      {
        id: 'one-typeface-rule',
        heading: 'One typeface, two weights',
        paragraphs: [
          'When students are limited to a single typeface in two weights and pure black-and-white contrast, every spacing decision suddenly matters. Scale, alignment, and negative space carry the entire composition.',
        ],
      },
    ],
  },
];

export const contactContent = {
  heading: 'Write to me',
  intro:
    'Fill the rows, or skip them and email me directly. Every brief gets a reply within two working days.',
  workTypes: ['Identity', 'Packaging', 'Web', 'Editorial', 'Other'],
  budgets: ['Under 5k', '5k to 10k', '10k to 25k', '25k and up'],
  timings: ['February', 'March', 'May', 'June', 'Not sure yet'],
  submitNote: 'I read every one myself.',
  faqHeadlinePrimary: 'Before you write.',
  faqHeadlineMuted: 'Answers to what people ask first.',
  faqs: [
    {
      question: 'How soon do you reply?',
      answer:
        'Every inquiry receives a personal reply within two working days, usually sooner during studio hours (weekdays 9:00 to 18:00 Eastern).',
    },
    {
      question: 'Where do rates start?',
      answer:
        'Focused build or art direction sprints start at CA$8,000, and full identity or end-to-end web projects typically range from CA$12,000 to CA$25,000+ depending on scope.',
    },
    {
      question: 'Do you work remotely?',
      answer:
        'Yes. Most clients are distributed across North America and Europe. Everything runs smoothly through concise weekly calls and shared live links.',
    },
    {
      question: 'What should I send with a brief?',
      answer:
        'A few lines about what you are building, what needs to change, your rough timeline, and any links to existing work are plenty to begin.',
    },
  ],
};
