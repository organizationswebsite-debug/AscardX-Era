export type ServiceCategory =
  | 'Engineering & AI'
  | 'Design & Brand'
  | 'Growth & Marketing'
  | 'Strategy & Enterprise';

export interface ServiceProcessStep {
  phase: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  tagline: string;
  purpose: string;
  summary: string;
  icon:
    | 'Globe'
    | 'Code2'
    | 'BrainCircuit'
    | 'Smartphone'
    | 'LayoutDashboard'
    | 'Palette'
    | 'Blocks'
    | 'ShoppingCart'
    | 'TrendingUp'
    | 'Search'
    | 'Compass'
    | 'Layers';
  benefits: { title: string; description: string }[];
  capabilities: string[];
  applications: string[];
  typicalDeliverables: string[];
  techStack: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFAQ[];
  approachNote: string;
  evaluationFocus: string;
  idealFor: string[];
  relatedSlugs: string[];
}

export const SERVICE_CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'Engineering & AI',
  'Design & Brand',
  'Growth & Marketing',
  'Strategy & Enterprise',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    index: '01',
    slug: 'web-development',
    name: 'Web Development',
    shortName: 'Web Development',
    category: 'Engineering & AI',
    tagline: 'Modern, responsive, and scalable web platforms built for business performance.',
    purpose:
      'Your website is often the primary touchpoint between your organization and prospective clients, partners, or stakeholders. Our web development service focuses on engineering fast, structured, responsive web platforms that communicate credibility clearly and support real business workflows.',
    summary:
      'Responsive corporate websites, web applications, and digital portals engineered for clarity, speed, and long-term maintainability.',
    icon: 'Globe',
    benefits: [
      {
        title: 'Stronger Digital Credibility',
        description:
          'A cohesive, modern web platform reflects the professionalism and operational maturity of your organization.',
      },
      {
        title: 'Cross-Device Accessibility',
        description:
          'Responsive layouts ensure smooth experiences across desktop, tablet, and mobile screens.',
      },
      {
        title: 'Maintainable Architecture',
        description:
          'Clean modular code structures simplify future updates, content expansion, and system integrations.',
      },
      {
        title: 'Conversion-Ready Flows',
        description:
          'Structured information architecture guides visitors logically toward inquiries, consultations, or service discovery.',
      },
    ],
    capabilities: [
      'Corporate and enterprise informational websites',
      'Custom front-end and full-stack web applications',
      'Responsive multi-page architectures and portals',
      'API integrations and third-party service connectivity',
      'Performance, accessibility, and technical SEO foundations',
      'Interactive UI states, smooth transitions, and clean form workflows',
      'Deployment configuration, SSL readiness, and technical handover documentation',
    ],
    applications: [
      'Official company websites and multi-brand corporate portals',
      'Startup product marketing platforms and launch sites',
      'Client inquiry hubs and interactive service directories',
      'Internal browser-based dashboards and operational tools',
    ],
    typicalDeliverables: [
      'Information architecture & sitemap outline',
      'Responsive production codebase (desktop, tablet & mobile)',
      'Performance & cross-browser quality checklist',
      'Deployment setup & handover documentation',
    ],
    techStack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'REST APIs', 'Vercel'],
    processSteps: [
      {
        phase: '01',
        title: 'Structure & Content Mapping',
        description: 'Define site goals, page hierarchy, user journeys, and inquiry touchpoints before writing code.',
      },
      {
        phase: '02',
        title: 'Interface & Component Architecture',
        description: 'Design modular UI sections, responsive breakpoints, and accessible typography systems.',
      },
      {
        phase: '03',
        title: 'Full-Stack Engineering & Integration',
        description: 'Build clean, performant pages connected with forms, CMS, APIs, or CRM pipelines as scoped.',
      },
      {
        phase: '04',
        title: 'QA, Launch & Handover',
        description: 'Review responsiveness, speed, metadata, and deploy cleanly with clear operational documentation.',
      },
    ],
    faqs: [
      {
        question: 'Can our website connect directly with our existing CRM or email tools?',
        answer:
          'Yes. Forms and lead capture points can be integrated with REST APIs, webhooks, CRM endpoints, or email services depending on your platform’s capabilities.',
      },
      {
        question: 'Will the website work smoothly on mobile phones and tablets?',
        answer:
          'Every build follows responsive layout principles across mobile, tablet, laptop, and widescreen displays.',
      },
      {
        question: 'Do we receive maintainable code after launch?',
        answer:
          'Yes. Code is structured modularly with clear configuration and handover notes so future updates remain straightforward.',
      },
    ],
    approachNote:
      'Every web build is planned around audience intent, technical scalability, and clean content hierarchy before development begins.',
    evaluationFocus: 'Measured through clarity of user navigation, responsive stability, load readiness, and structured inquiry paths.',
    idealFor: [
      'Startups & Entrepreneurs',
      'Small & Medium-Sized Businesses',
      'Established Companies',
      'Professional Service Providers',
    ],
    relatedSlugs: ['ui-ux-design', 'custom-software-development', 'search-engine-optimization'],
  },
  {
    id: 'custom-software-development',
    index: '02',
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    shortName: 'Custom Software',
    category: 'Engineering & AI',
    tagline: 'Purpose-built software systems tailored to your organization’s unique workflows.',
    purpose:
      'Off-the-shelf tools rarely align cleanly with every organization’s operating model. Our custom software development service is designed to architect and build tailored software solutions that remove manual bottlenecks, centralize operational data, and grow alongside your business.',
    summary:
      'Tailored business applications, management platforms, and internal systems designed around specific operational requirements.',
    icon: 'Code2',
    benefits: [
      {
        title: 'Workflow Alignment',
        description:
          'Software is shaped around how your teams actually operate instead of forcing workarounds around rigid templates.',
      },
      {
        title: 'Operational Visibility',
        description:
          'Centralized platforms help organize records, requests, approvals, and departmental activities in one place.',
      },
      {
        title: 'Scalable Foundations',
        description:
          'Modular architecture enables adding features, roles, and integrations as organizational demands increase.',
      },
      {
        title: 'Reduced Manual Overhead',
        description:
          'Structured digital workflows cut down repetitive spreadsheet tracking and fragmented communication.',
      },
    ],
    capabilities: [
      'Custom web-based business management systems',
      'Role-based access architectures and multi-department portals',
      'Database design, data structuring, and API development',
      'Authentication flows and secure permission modeling',
      'Integration with existing tools and cloud services',
      'Reporting views, exports, and operational workflow automation',
      'Legacy system refactoring and modernization planning',
    ],
    applications: [
      'Internal CRM, operations, and project coordination systems',
      'Clinic, institute, or service booking and record platforms',
      'Inventory, procurement, and request-approval systems',
      'B2B client portals and vendor management applications',
    ],
    typicalDeliverables: [
      'Functional specification & role-permission matrix',
      'Database schema & API architecture documentation',
      'Iterative staging builds for stakeholder testing',
      'Deployment setup, backup notes & admin handover guide',
    ],
    techStack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'REST / GraphQL', 'Cloud APIs'],
    processSteps: [
      {
        phase: '01',
        title: 'Workflow & Requirement Analysis',
        description: 'Document real departmental processes, bottlenecks, roles, and data relationships.',
      },
      {
        phase: '02',
        title: 'System & Data Architecture',
        description: 'Design modular backend services, database schemas, and clear access-control boundaries.',
      },
      {
        phase: '03',
        title: 'Iterative Feature Engineering',
        description: 'Build and review core modules in transparent milestones so stakeholders validate early.',
      },
      {
        phase: '04',
        title: 'Verification & Deployment',
        description: 'Conduct workflow verification, role testing, deployment hardening, and team onboarding support.',
      },
    ],
    faqs: [
      {
        question: 'When does custom software make more sense than off-the-shelf SaaS?',
        answer:
          'When your workflows rely on multiple disconnected spreadsheets, unique approval logic, custom role permissions, or data ownership requirements that generic tools fail to cover cleanly.',
      },
      {
        question: 'Can we start with core modules and expand later?',
        answer:
          'Yes. Modular architecture lets you launch essential operational workflows first and introduce additional modules or integrations in phased iterations.',
      },
      {
        question: 'How are different team permissions handled?',
        answer:
          'Systems are planned with explicit role-based access control so each department or user sees only the views and actions relevant to their responsibilities.',
      },
    ],
    approachNote:
      'We focus on careful requirements modeling, clear role boundaries, and maintainable engineering practices to ensure long-term usability.',
    evaluationFocus: 'Assessed on workflow accuracy, data integrity, role clarity, maintainability, and reduction in manual friction.',
    idealFor: [
      'Established Companies',
      'Healthcare Organizations',
      'Small & Medium-Sized Businesses',
      'Organizations Seeking Digital Transformation',
    ],
    relatedSlugs: ['ai-automation-solutions', 'it-consulting', 'business-technology-solutions'],
  },
  {
    id: 'ai-automation-solutions',
    index: '03',
    slug: 'ai-automation-solutions',
    name: 'AI & Automation Solutions',
    shortName: 'AI & Automation',
    category: 'Engineering & AI',
    tagline: 'Intelligent workflows that streamline repetitive processes and support smarter operations.',
    purpose:
      'Modern organizations lose valuable time to repetitive administrative tasks, slow response cycles, and disconnected data. Our AI & Automation service explores practical, responsible ways to integrate intelligent tooling and automated workflows directly into everyday business operations.',
    summary:
      'Practical workflow automation, AI-assisted tools, and intelligent process integrations designed to improve operational efficiency.',
    icon: 'BrainCircuit',
    benefits: [
      {
        title: 'Greater Team Efficiency',
        description:
          'Automating repetitive routing, follow-ups, and data handling frees staff to focus on higher-value decisions.',
      },
      {
        title: 'Faster Response Readiness',
        description:
          'Structured inquiry triage and automated notifications help teams act more promptly on incoming requests.',
      },
      {
        title: 'More Consistent Processes',
        description:
          'Standardized digital workflows reduce manual entry errors and improve operational reliability.',
      },
      {
        title: 'Practical, Business-Led Adoption',
        description:
          'We focus on useful automation with clear human oversight rather than hype-driven complexity.',
      },
    ],
    capabilities: [
      'Business workflow mapping and automation opportunity audits',
      'Automated lead capture, routing, and notification pipelines',
      'AI-assisted knowledge retrieval and internal support helpers',
      'Document processing and structured data extraction workflows',
      'API-based automation connecting CRMs, forms, and team tools',
      'Prompt engineering and structured output validation pipelines',
      'Custom intelligent interfaces integrated into existing software',
    ],
    applications: [
      'Automated inquiry qualification and CRM synchronization',
      'Internal SOP and document assistance portals',
      'Scheduling, reminder, and operational status automations',
      'Content drafting, summarization, and workflow support tooling',
    ],
    typicalDeliverables: [
      'Automation opportunity map & workflow blueprint',
      'Configured webhook / API integration pipelines',
      'Human-in-the-loop review checkpoints & error handling notes',
      'Operational guide for monitoring and maintaining flows',
    ],
    techStack: ['Python', 'TypeScript', 'LLM APIs', 'Webhooks', 'REST Integrations', 'RAG Pipelines', 'Workflow Engines'],
    processSteps: [
      {
        phase: '01',
        title: 'Process Audit & Bottleneck Discovery',
        description: 'Identify repetitive, rule-based, or information-heavy tasks suited for practical automation.',
      },
      {
        phase: '02',
        title: 'Workflow & Guardrail Design',
        description: 'Map triggers, data transformations, fallback paths, and human approval checkpoints.',
      },
      {
        phase: '03',
        title: 'Integration & Controlled Testing',
        description: 'Connect APIs, AI tooling, and internal apps, testing edge cases and data quality thoroughly.',
      },
      {
        phase: '04',
        title: 'Rollout & Operational Monitoring',
        description: 'Deploy gradually with logging visibility and clear documentation for internal teams.',
      },
    ],
    faqs: [
      {
        question: 'Does AI automation replace our staff?',
        answer:
          'No — our focus is practical augmentation. Automations handle repetitive sorting, notifications, and drafting while keeping human oversight over decisions and client communication.',
      },
      {
        question: 'What kinds of tools can be connected together?',
        answer:
          'Any platforms exposing APIs or webhooks — such as website forms, CRMs, spreadsheets, email systems, messaging tools, and internal databases.',
      },
      {
        question: 'How do you handle reliability and unexpected inputs?',
        answer:
          'Every automated pipeline should include input validation, fallback notifications, and clear logging so exceptions never get silently dropped.',
      },
    ],
    approachNote:
      'Every automation initiative emphasizes transparency, data hygiene, measurable operational fit, and sensible human review points.',
    evaluationFocus: 'Focused on time saved on repetitive tasks, data consistency, turnaround speed, and clear operational oversight.',
    idealFor: [
      'Organizations Seeking Digital Transformation',
      'Small & Medium-Sized Businesses',
      'Established Companies',
      'Startups & Entrepreneurs',
    ],
    relatedSlugs: ['custom-software-development', 'business-technology-solutions', 'it-consulting'],
  },
  {
    id: 'mobile-application-development',
    index: '04',
    slug: 'mobile-application-development',
    name: 'Mobile Application Development',
    shortName: 'Mobile Apps',
    category: 'Engineering & AI',
    tagline: 'Intuitive mobile experiences that extend your services directly to users on the move.',
    purpose:
      'Mobile devices are central to how customers, teams, and communities interact with modern services. Our mobile application development service focuses on designing and building reliable, user-friendly applications tailored for practical day-to-day engagement.',
    summary:
      'Cross-platform and mobile-first applications focused on usability, performance, and seamless connection to your backend systems.',
    icon: 'Smartphone',
    benefits: [
      {
        title: 'Direct User Accessibility',
        description:
          'Reach audiences and internal staff through familiar mobile patterns optimized for quick interaction.',
      },
      {
        title: 'Unified Product Ecosystems',
        description:
          'Connect mobile experiences with existing web platforms, databases, and operational tools.',
      },
      {
        title: 'Consistent Cross-Device Feel',
        description:
          'Modern development approaches streamline delivery across Android and iOS environments.',
      },
      {
        title: 'Structured Engagement',
        description:
          'Support real-time notifications, streamlined forms, and task flows suited for small screens.',
      },
    ],
    capabilities: [
      'Mobile product architecture and user-flow planning',
      'Cross-platform Android and iOS application development',
      'UI implementation aligned with native usability patterns',
      'REST/API integration and secure authentication flows',
      'Push notification architecture and status updates',
      'Offline-friendly state handling and responsive feedback',
      'App store preparation guidance and release readiness support',
    ],
    applications: [
      'Customer-facing service request and booking applications',
      'Startup companion apps connected to web platforms',
      'Field team check-in, task, and reporting utilities',
      'Retail catalog, loyalty, and order tracking mobile experiences',
    ],
    typicalDeliverables: [
      'Interactive screen flow & navigation architecture',
      'Cross-platform mobile build (Android / iOS ready)',
      'API & authentication integration layer',
      'Store submission checklist & build handover notes',
    ],
    techStack: ['Flutter', 'React Native', 'TypeScript', 'Dart', 'REST APIs', 'Firebase / Cloud', 'Push Notifications'],
    processSteps: [
      {
        phase: '01',
        title: 'Mobile Scope & Core Flows',
        description: 'Prioritize essential mobile journeys so the app stays focused, fast, and intuitive.',
      },
      {
        phase: '02',
        title: 'Touch-First UI Prototyping',
        description: 'Design thumb-friendly navigation, clear states, and readable mobile typography.',
      },
      {
        phase: '03',
        title: 'App Engineering & Backend Sync',
        description: 'Implement screens, local state, API connections, and authentication cleanly.',
      },
      {
        phase: '04',
        title: 'Device Testing & Release Prep',
        description: 'Validate layouts across screen sizes, review performance, and prepare deployment assets.',
      },
    ],
    faqs: [
      {
        question: 'Should we build cross-platform or separate native apps?',
        answer:
          'For most business apps, cross-platform frameworks like Flutter or React Native allow sharing core logic cleanly across Android and iOS while keeping maintenance focused.',
      },
      {
        question: 'Can a mobile app share data with our existing website or CRM?',
        answer:
          'Yes. Using a unified API layer, web platforms, internal dashboards, and mobile apps can stay synchronized on the same structured data.',
      },
      {
        question: 'Do you help prepare for app store publishing?',
        answer:
          'Yes, builds include guidance on store asset requirements, privacy checklists, and release configuration.',
      },
    ],
    approachNote:
      'We prioritize clear navigation, crisp ergonomics, and lean feature scope so mobile applications remain fast and intuitive to use.',
    evaluationFocus: 'Evaluated on interaction smoothness, cross-device responsiveness, flow clarity, and dependable API synchronization.',
    idealFor: [
      'Startups & Entrepreneurs',
      'Retail & E-commerce Businesses',
      'Healthcare Organizations',
      'Small & Medium-Sized Businesses',
    ],
    relatedSlugs: ['ui-ux-design', 'web-development', 'custom-software-development'],
  },
  {
    id: 'ui-ux-design',
    index: '05',
    slug: 'ui-ux-design',
    name: 'UI/UX Design',
    shortName: 'UI/UX Design',
    category: 'Design & Brand',
    tagline: 'Human-centered interfaces engineered for clarity, usability, and visual precision.',
    purpose:
      'Strong technology can still underperform if users struggle to understand or navigate it. Our UI/UX design service translates complex requirements into calm, structured, accessible digital experiences that feel effortless to navigate and reinforce brand authority.',
    summary:
      'User research framing, wireframing, interactive prototyping, and scalable design systems for web and mobile products.',
    icon: 'LayoutDashboard',
    benefits: [
      {
        title: 'Lower User Friction',
        description:
          'Clear visual hierarchy and intuitive navigation help visitors and staff complete tasks more confidently.',
      },
      {
        title: 'Faster, Cleaner Engineering',
        description:
          'Well-defined prototypes and component libraries reduce ambiguity during development.',
      },
      {
        title: 'Cohesive Visual Language',
        description:
          'Consistent spacing, typography, and interaction rules create a unified brand feel across screens.',
      },
      {
        title: 'Thoughtful Accessibility',
        description:
          'Readable contrast, clear labels, and structured layouts broaden usability across diverse audiences.',
      },
    ],
    capabilities: [
      'Information architecture and user-journey mapping',
      'Low- and high-fidelity wireframing',
      'Interactive clickable prototypes for stakeholder review',
      'Modern web, dashboard, and mobile UI design',
      'Reusable component and design token systems',
      'Micro-interaction and motion direction guidelines',
      'Usability evaluations and interface redesign direction',
    ],
    applications: [
      'Redesigning legacy websites or complex software dashboards',
      'Prototyping startup MVPs prior to engineering investment',
      'Standardizing UI across multiple corporate web properties',
      'Optimizing e-commerce product discovery and inquiry flows',
    ],
    typicalDeliverables: [
      'User-flow diagrams & structural wireframes',
      'High-fidelity responsive UI screens in Figma',
      'Interactive clickable prototype link',
      'Component library & spacing/color token spec',
    ],
    techStack: ['Figma', 'Design Tokens', 'Auto Layout', 'Prototyping', 'WCAG Contrast', 'Responsive Grids'],
    processSteps: [
      {
        phase: '01',
        title: 'User & Goal Framing',
        description: 'Clarify primary user tasks, pain points, and key business actions on each screen.',
      },
      {
        phase: '02',
        title: 'Wireframing & Flow Structure',
        description: 'Validate page hierarchy, navigation clarity, and content density before visual styling.',
      },
      {
        phase: '03',
        title: 'Visual UI & Design System',
        description: 'Apply brand typography, colors, spacing rules, and reusable component states.',
      },
      {
        phase: '04',
        title: 'Prototype Review & Handoff',
        description: 'Walk through clickable interactions and organize clean developer handoff specifications.',
      },
    ],
    faqs: [
      {
        question: 'Can you design our interface before committing to full development?',
        answer:
          'Yes. Starting with wireframes and a clickable prototype lets stakeholders validate structure and flow early, reducing rework during engineering.',
      },
      {
        question: 'Do you redesign existing websites or dashboards without starting from zero?',
        answer:
          'Yes. Usability evaluations can pinpoint high-friction screens and guide phased visual and structural improvements.',
      },
      {
        question: 'What is included in a design system?',
        answer:
          'Core typography scales, color palettes, button/input states, card styles, spacing tokens, and layout grid rules for consistency.',
      },
    ],
    approachNote:
      'Every interface choice is balanced between aesthetic refinement, functional clarity, and practical implementation feasibility.',
    evaluationFocus: 'Measured by task clarity, visual consistency, readability, contrast accessibility, and developer handoff readiness.',
    idealFor: [
      'Startups & Entrepreneurs',
      'Retail & E-commerce Businesses',
      'Healthcare Organizations',
      'Established Companies',
    ],
    relatedSlugs: ['web-development', 'mobile-application-development', 'graphic-design-brand-identity'],
  },
  {
    id: 'graphic-design-brand-identity',
    index: '06',
    slug: 'graphic-design-brand-identity',
    name: 'Graphic Design & Brand Identity',
    shortName: 'Brand Identity',
    category: 'Design & Brand',
    tagline: 'Distinctive visual systems that communicate corporate authority and brand personality.',
    purpose:
      'First impressions shape how seriously a business is perceived. Our graphic design and brand identity service helps organizations move past generic visuals by crafting cohesive, memorable identity systems built to perform across digital and print touchpoints.',
    summary:
      'Logo systems, brand guidelines, corporate stationery, presentation assets, and digital marketing visuals built for consistency.',
    icon: 'Palette',
    benefits: [
      {
        title: 'Recognizable Brand Presence',
        description:
          'A cohesive visual system distinguishes your company clearly across websites, social channels, and proposals.',
      },
      {
        title: 'Consistent Stakeholder Materials',
        description:
          'Unified typography, colors, and layouts elevate every pitch deck, profile, and brochure.',
      },
      {
        title: 'Greater Marketing Efficiency',
        description:
          'Clear brand guidelines help internal teams and partners create aligned visuals faster.',
      },
      {
        title: 'Executive-Grade Positioning',
        description:
          'Clean visual discipline reinforces professionalism, trust, and premium quality.',
      },
    ],
    capabilities: [
      'Logo design, wordmarks, and brand mark refinement',
      'Color palette, typography, and visual style direction',
      'Comprehensive brand identity guidelines documentation',
      'Corporate profiles, pitch decks, and business stationery',
      'Social media visual systems and campaign creatives',
      'Marketing collateral for digital and print distribution',
      'Iconography direction and visual asset templates',
    ],
    applications: [
      'New brand launches for startups and corporate ventures',
      'Visual refreshes for growing or re-positioning organizations',
      'Consistent social media and digital advertising template kits',
      'Proposal decks, company profiles, and event materials',
    ],
    typicalDeliverables: [
      'Primary, secondary & icon logo suite (SVG/PNG/PDF)',
      'Brand guidelines document (colors, typography, usage rules)',
      'Core stationery & social template starter kit',
      'Print- and web-ready exported asset package',
    ],
    techStack: ['Adobe Illustrator', 'Photoshop', 'Figma', 'Vector Systems', 'CMYK / RGB Prep', 'Presentation Decks'],
    processSteps: [
      {
        phase: '01',
        title: 'Brand Discovery & Positioning',
        description: 'Define target audience, brand personality, industry context, and visual tone goals.',
      },
      {
        phase: '02',
        title: 'Visual Concept Exploration',
        description: 'Develop distinctive logo directions, color pairings, and typographic pairings.',
      },
      {
        phase: '03',
        title: 'System Refinement & Guidelines',
        description: 'Refine the selected direction into scalable marks, layouts, and clear usage rules.',
      },
      {
        phase: '04',
        title: 'Asset Packaging & Delivery',
        description: 'Export crisp vector, web, social, and print-ready files organized for immediate team use.',
      },
    ],
    faqs: [
      {
        question: 'Will we get scalable vector files for print and signage?',
        answer:
          'Yes. Final brand marks are exported in scalable vector formats (SVG/PDF) alongside web-ready PNG variants.',
      },
      {
        question: 'Can you refresh our existing identity instead of rebranding completely?',
        answer:
          'Yes. We can modernize typography, color discipline, spacing, and supporting templates while preserving recognizable brand equity.',
      },
      {
        question: 'Why do brand guidelines matter?',
        answer:
          'They ensure websites, presentations, social posts, and printed collateral look unmistakably like one cohesive company over time.',
      },
    ],
    approachNote:
      'We approach branding strategically — grounding every visual mark and layout choice in the company’s positioning and target audience.',
    evaluationFocus: 'Assessed on visual distinctiveness, scalability across sizes, brand consistency, and adaptability across digital & print.',
    idealFor: [
      'Startups & Entrepreneurs',
      'Professional Service Providers',
      'Small & Medium-Sized Businesses',
      'Retail & E-commerce Businesses',
    ],
    relatedSlugs: ['ui-ux-design', 'digital-marketing', 'web-development'],
  },
  {
    id: 'wordpress-development',
    index: '07',
    slug: 'wordpress-development',
    name: 'WordPress Development',
    shortName: 'WordPress Development',
    category: 'Engineering & AI',
    tagline: 'Flexible, content-friendly websites engineered for easy team management.',
    purpose:
      'When organizations need an agile content management platform their internal teams can update comfortably, WordPress remains a versatile choice. Our WordPress development service focuses on clean architecture, responsive styling, security hygiene, and maintainable editorial workflows.',
    summary:
      'Custom WordPress themes, structured corporate sites, CMS optimization, and manageable publishing platforms.',
    icon: 'Blocks',
    benefits: [
      {
        title: 'Independent Content Updates',
        description:
          'Non-technical team members can publish pages, announcements, and articles without coding bottlenecks.',
      },
      {
        title: 'Flexible Growth Options',
        description:
          'Structured setups allow adding sections, landing pages, or content types as communication needs evolve.',
      },
      {
        title: 'Faster Launch Readiness',
        description:
          'Leveraging mature CMS foundations enables practical timelines for content-heavy websites.',
      },
      {
        title: 'SEO-Ready Foundations',
        description:
          'Clean semantic markup, metadata structure, and logical URL hierarchies support search visibility.',
      },
    ],
    capabilities: [
      'Custom WordPress site builds and theme customization',
      'Custom post types and structured editorial fields',
      'Responsive business, blog, and institutional setups',
      'Lean plugin selection and bloat minimization',
      'Speed optimization, caching basics, and security hardening practices',
      'CMS editing guides for internal content teams',
      'Website migrations, refreshes, and ongoing technical support plans',
    ],
    applications: [
      'Educational institution portals and news/events hubs',
      'Corporate websites requiring frequent team-managed updates',
      'Service-based business websites and content-rich blogs',
      'Campaign landing pages and resource libraries',
    ],
    typicalDeliverables: [
      'Structured WordPress installation & custom styling',
      'Configured CMS fields, forms & SEO metadata basics',
      'Performance & basic security hygiene checklist',
      'Editor walkthrough guide for updating pages/posts',
    ],
    techStack: ['WordPress', 'PHP', 'Gutenberg / Custom Blocks', 'ACF', 'HTML/CSS/JS', 'Caching & Security Hygiene'],
    processSteps: [
      {
        phase: '01',
        title: 'Content Model & CMS Planning',
        description: 'Map pages, blogs, custom content types, and team editing permissions.',
      },
      {
        phase: '02',
        title: 'Lean Theme & Block Setup',
        description: 'Build clean responsive templates avoiding fragile, overloaded plugin stacks.',
      },
      {
        phase: '03',
        title: 'Optimization & Security Hygiene',
        description: 'Configure caching, image sizing, clean URLs, backups, and access safeguards.',
      },
      {
        phase: '04',
        title: 'Launch & Team Walkthrough',
        description: 'Deploy live and provide concise editing instructions so staff manage updates independently.',
      },
    ],
    faqs: [
      {
        question: 'Can our staff update text, images, and blog posts easily?',
        answer:
          'Yes. WordPress builds are organized around clean editing fields so non-technical team members can make updates confidently.',
      },
      {
        question: 'How do you prevent WordPress sites from becoming slow?',
        answer:
          'By selecting only essential plugins, keeping themes lean, optimizing image delivery, and configuring sound caching fundamentals.',
      },
      {
        question: 'Can an older WordPress website be redesigned or cleaned up?',
        answer:
          'Yes. Existing content can be migrated into a refreshed, cleaner structure with improved responsiveness and maintainability.',
      },
    ],
    approachNote:
      'Rather than assembling fragile plugin stacks, we emphasize lean configurations, clean layouts, and reliable editorial workflows.',
    evaluationFocus: 'Measured on editorial ease, plugin hygiene, mobile responsiveness, semantic structure, and page readiness.',
    idealFor: [
      'Educational Institutions',
      'Small & Medium-Sized Businesses',
      'Professional Service Providers',
      'Startups & Entrepreneurs',
    ],
    relatedSlugs: ['search-engine-optimization', 'web-development', 'e-commerce-development'],
  },
  {
    id: 'e-commerce-development',
    index: '08',
    slug: 'e-commerce-development',
    name: 'E-commerce Development',
    shortName: 'E-commerce',
    category: 'Engineering & AI',
    tagline: 'Structured online storefronts designed to simplify product discovery and purchasing.',
    purpose:
      'Selling online requires more than listing products on a webpage. Our e-commerce development service focuses on building dependable, mobile-ready digital storefronts with intuitive catalog organization, clear checkout flows, and scalable operational management.',
    summary:
      'Custom and platform-based online stores engineered for product clarity, smooth checkout journeys, and mobile shoppers.',
    icon: 'ShoppingCart',
    benefits: [
      {
        title: 'Frictionless Shopping Journeys',
        description:
          'Organized categories, filtering, and clear product presentation help customers find what they need quickly.',
      },
      {
        title: 'Mobile-First Readiness',
        description:
          'Smooth browsing and checkout across smartphones supports how modern online buyers shop.',
      },
      {
        title: 'Centralized Catalog Operations',
        description:
          'Structured dashboards simplify managing products, variations, orders, and promotional updates.',
      },
      {
        title: 'Expandable Store Architecture',
        description:
          'Foundations can adapt to broader catalogs, payment options, and marketing integrations over time.',
      },
    ],
    capabilities: [
      'E-commerce storefront architecture and responsive design',
      'Product catalog structuring, categories, filters, and search UX',
      'Cart, checkout flow, and payment/shipping integration planning',
      'Order management and automated customer notification setups',
      'Storefront speed, trust cues, and technical SEO readiness',
      'Promotional banners, discount logic, and collection pages',
      'Platform setup across custom web stacks or CMS commerce solutions',
    ],
    applications: [
      'Direct-to-consumer retail stores and brand flagships',
      'B2B wholesale product catalogs and inquiry-based ordering',
      'Multi-category digital marketplaces and specialty shops',
      'Physical retailers launching an integrated online sales channel',
    ],
    typicalDeliverables: [
      'Catalog taxonomy & storefront page architecture',
      'Responsive product, cart & checkout implementation',
      'Configured order workflow & notification templates',
      'Store operations & product management handover guide',
    ],
    techStack: ['WooCommerce', 'Shopify', 'Custom React Commerce', 'Payment Gateways', 'Catalog Schemas', 'Analytics Hooks'],
    processSteps: [
      {
        phase: '01',
        title: 'Catalog & Customer Journey Plan',
        description: 'Organize product categories, variants, shipping rules, and payment options cleanly.',
      },
      {
        phase: '02',
        title: 'Storefront UI & Discovery UX',
        description: 'Design product grids, detail pages, search filters, and distraction-free checkout.',
      },
      {
        phase: '03',
        title: 'Commerce Build & Integrations',
        description: 'Implement cart logic, order notifications, tax/shipping configs, and tracking hooks.',
      },
      {
        phase: '04',
        title: 'End-to-End Checkout QA & Launch',
        description: 'Test order flows across mobile and desktop before handing over catalog management.',
      },
    ],
    faqs: [
      {
        question: 'Can you recommend the right e-commerce platform for our business?',
        answer:
          'Yes. Platform selection depends on catalog size, customization needs, payment preferences, and whether your team prefers a managed CMS or custom web stack.',
      },
      {
        question: 'Will customers be able to browse and order easily on mobile?',
        answer:
          'Yes. Product discovery, variant selection, cart controls, and checkout inputs are designed mobile-first.',
      },
      {
        question: 'Can we manage products and orders ourselves after launch?',
        answer:
          'Yes. Store administration is structured so internal staff can update inventory, pricing, banners, and order statuses easily.',
      },
    ],
    approachNote:
      'We focus on clarity, product presentation, and checkout simplicity — removing unnecessary steps between interest and order placement.',
    evaluationFocus: 'Evaluated on catalog discoverability, mobile checkout clarity, page speed, and ease of internal order management.',
    idealFor: [
      'Retail & E-commerce Businesses',
      'Small & Medium-Sized Businesses',
      'Startups & Entrepreneurs',
    ],
    relatedSlugs: ['ui-ux-design', 'digital-marketing', 'search-engine-optimization'],
  },
  {
    id: 'digital-marketing',
    index: '09',
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    shortName: 'Digital Marketing',
    category: 'Growth & Marketing',
    tagline: 'Strategic digital communication built to elevate visibility, awareness, and inquiries.',
    purpose:
      'Even well-engineered digital products need consistent, thoughtful outreach to reach the right audience. Our digital marketing service focuses on structured channel strategy, aligned brand messaging, and purposeful campaigns tailored to real business objectives.',
    summary:
      'Audience-focused digital strategy, social media positioning, content planning, and performance-minded campaign execution.',
    icon: 'TrendingUp',
    benefits: [
      {
        title: 'Focused Audience Reach',
        description:
          'Messaging and channel selection are tailored to the specific decision-makers and customers you serve.',
      },
      {
        title: 'Aligned Brand Storytelling',
        description:
          'Campaigns stay consistent with your core visual identity, tone, and corporate positioning.',
      },
      {
        title: 'Coordinated Funnel Support',
        description:
          'Outreach works hand-in-hand with website landing pages and structured inquiry flows.',
      },
      {
        title: 'Structured Performance Review',
        description:
          'Campaign activities are guided by clear goals and regular review rather than guesswork.',
      },
    ],
    capabilities: [
      'Digital channel strategy and audience positioning',
      'Social media content planning and brand communication',
      'Campaign creative direction and landing page alignment',
      'Paid digital campaign setup and structured monitoring frameworks',
      'Content calendars supporting awareness and lead generation',
      'Messaging frameworks and value-proposition clarity',
      'Periodic reporting and strategic iteration recommendations',
    ],
    applications: [
      'Brand awareness initiatives for newly launched ventures',
      'Ongoing corporate presence management across digital channels',
      'Promotional campaigns for retail products or service offerings',
      'Admissions, event, and announcement outreach for institutions',
    ],
    typicalDeliverables: [
      'Audience & channel positioning brief',
      'Monthly content & campaign calendar structure',
      'Aligned creative direction & copywriting frameworks',
      'Review snapshot summarizing learnings & next actions',
    ],
    techStack: ['Meta Ads Manager', 'Google Ads', 'Social Strategy', 'Content Calendars', 'GA4 Fundamentals', 'UTM Tracking'],
    processSteps: [
      {
        phase: '01',
        title: 'Audience & Objective Alignment',
        description: 'Clarify who you need to reach, core messaging, and the desired inquiry action.',
      },
      {
        phase: '02',
        title: 'Channel & Content Strategy',
        description: 'Structure balanced content pillars and select relevant organic or paid channels.',
      },
      {
        phase: '03',
        title: 'Creative Execution & Coordination',
        description: 'Align campaign creatives, captions, and destination landing pages seamlessly.',
      },
      {
        phase: '04',
        title: 'Review & Strategic Refinement',
        description: 'Evaluate engagement patterns and refine messaging and channel focus iteratively.',
      },
    ],
    faqs: [
      {
        question: 'Do you promise instant viral growth or guaranteed sales?',
        answer:
          'No. Sustainable digital growth depends on offer fit, consistent messaging, landing page clarity, and disciplined testing — we focus on honest strategy rather than unrealistic guarantees.',
      },
      {
        question: 'Can marketing align directly with our website and branding?',
        answer:
          'Yes. Keeping marketing, design identity, and website structure coordinated prevents disconnected user experiences.',
      },
      {
        question: 'How is digital marketing structured for smaller teams?',
        answer:
          'We prioritize the few channels most relevant to your audience instead of spreading effort thinly across every platform.',
      },
    ],
    approachNote:
      'We avoid vague vanity metrics — centering digital marketing efforts on clarity of message, audience fit, and sustainable brand growth.',
    evaluationFocus: 'Tracked through audience relevance, message consistency, qualified inquiry alignment, and iterative campaign learning.',
    idealFor: [
      'Retail & E-commerce Businesses',
      'Small & Medium-Sized Businesses',
      'Educational Institutions',
      'Startups & Entrepreneurs',
    ],
    relatedSlugs: ['search-engine-optimization', 'graphic-design-brand-identity', 'web-development'],
  },
  {
    id: 'search-engine-optimization',
    index: '10',
    slug: 'search-engine-optimization',
    name: 'Search Engine Optimization (SEO)',
    shortName: 'SEO',
    category: 'Growth & Marketing',
    tagline: 'Technical and content foundations designed to strengthen sustainable organic visibility.',
    purpose:
      'Search visibility is built through sound technical structure, relevant content, and consistent authority over time. Our SEO service focuses on transparent, best-practice optimization that helps search engines understand your platform and helps the right audiences discover it.',
    summary:
      'Technical SEO reviews, on-page architecture, keyword research alignment, and sustainable content optimization frameworks.',
    icon: 'Search',
    benefits: [
      {
        title: 'Stronger Search Discoverability',
        description:
          'Structured pages and clear semantic hierarchy help your core services align with relevant search queries.',
      },
      {
        title: 'Healthier Website Foundations',
        description:
          'Technical audits uncover crawlability, indexing, speed, and mobile-readiness improvements.',
      },
      {
        title: 'Long-Term Visibility Asset',
        description:
          'Ethical organic practices build enduring value rather than relying solely on short-term ad spend.',
      },
      {
        title: 'Better User Clarity',
        description:
          'Well-structured content organized around real questions improves usability for human visitors too.',
      },
    ],
    capabilities: [
      'Technical SEO audits and site-structure diagnostics',
      'Keyword research and search-intent mapping',
      'On-page optimization for titles, headings, metadata, and internal linking',
      'Structured data / schema markup planning',
      'Core Web Vitals, mobile usability, and indexing readiness reviews',
      'Local and service-based visibility structuring',
      'Content strategy frameworks and ongoing optimization roadmaps',
    ],
    applications: [
      'Improving organic discovery for corporate service websites',
      'Optimizing e-commerce category and product structures',
      'Building SEO-ready architectures before a website launch or redesign',
      'Supporting professional practices with regional search visibility',
    ],
    typicalDeliverables: [
      'Technical SEO diagnostic checklist & priority list',
      'Keyword-to-page mapping sheet',
      'On-page metadata & internal-linking recommendations',
      'Content topic roadmap aligned with search intent',
    ],
    techStack: ['Search Console', 'GA4', 'Semantic HTML', 'Schema.org', 'Core Web Vitals', 'Sitemap / Robots'],
    processSteps: [
      {
        phase: '01',
        title: 'Technical & Content Baseline Audit',
        description: 'Inspect crawlability, indexing, heading structure, speed, and existing metadata.',
      },
      {
        phase: '02',
        title: 'Intent & Keyword Architecture',
        description: 'Map relevant topics and search queries clearly to dedicated service or content pages.',
      },
      {
        phase: '03',
        title: 'On-Page & Technical Implementation',
        description: 'Apply clean titles, descriptions, semantic markup, internal links, and schema basics.',
      },
      {
        phase: '04',
        title: 'Ongoing Review & Content Guidance',
        description: 'Track indexing and query patterns to prioritize steady, sustainable improvements.',
      },
    ],
    faqs: [
      {
        question: 'Can anyone guarantee a #1 ranking on Google?',
        answer:
          'No. Search rankings are controlled by search engines and depend on competition, site authority, and time. We focus strictly on transparent, best-practice fundamentals.',
      },
      {
        question: 'When is the best time to think about SEO?',
        answer:
          'Ideally before launching or redesigning a website, so URL structure, page hierarchy, and technical performance start on a solid foundation.',
      },
      {
        question: 'Do you use safe white-hat practices?',
        answer:
          'Yes. We avoid spammy link schemes or shortcut tactics and focus on technical health, clarity, and genuinely useful content structure.',
      },
    ],
    approachNote:
      'We follow sustainable, white-hat search practices and never guarantee specific ranking positions outside a search engine’s control.',
    evaluationFocus: 'Evaluated via crawl health, semantic structure, Core Web Vitals readiness, indexing clarity, and content alignment.',
    idealFor: [
      'Small & Medium-Sized Businesses',
      'Retail & E-commerce Businesses',
      'Professional Service Providers',
      'Established Companies',
    ],
    relatedSlugs: ['digital-marketing', 'web-development', 'wordpress-development'],
  },
  {
    id: 'it-consulting',
    index: '11',
    slug: 'it-consulting',
    name: 'IT Consulting',
    shortName: 'IT Consulting',
    category: 'Strategy & Enterprise',
    tagline: 'Objective technology guidance to help leadership make confident digital decisions.',
    purpose:
      'Selecting the wrong software stack, vendor, or digital roadmap can become costly quickly. Our IT consulting service provides structured advisory support to help business leaders evaluate options, identify operational bottlenecks, and plan practical technology investments.',
    summary:
      'Technology roadmap planning, architecture reviews, digital readiness assessments, and strategic IT advisory.',
    icon: 'Compass',
    benefits: [
      {
        title: 'Informed Technology Investments',
        description:
          'Clarify requirements and trade-offs before committing budget to major software or platform builds.',
      },
      {
        title: 'Reduced Execution Risk',
        description:
          'Structured scoping and architecture reviews help uncover integration gaps and risks early.',
      },
      {
        title: 'Clear Modernization Roadmaps',
        description:
          'Break ambitious digital transformation goals into realistic, prioritized phases.',
      },
      {
        title: 'Business-Aligned Guidance',
        description:
          'Technical recommendations are explained in plain executive language tied to operational outcomes.',
      },
    ],
    capabilities: [
      'Digital readiness and current-state technology assessments',
      'Software stack evaluation and build-vs-buy analysis',
      'System architecture planning and scalability reviews',
      'Process digitization and automation prioritization',
      'Data organization and role-governance recommendations',
      'Vendor/platform selection frameworks and scope preparation',
      'Executive advisory for ongoing technology initiatives',
    ],
    applications: [
      'Planning a phased shift away from manual spreadsheet operations',
      'Evaluating architecture before launching a custom software initiative',
      'Aligning IT priorities across growing teams or departments',
      'Reviewing existing digital platforms for modernization opportunities',
    ],
    typicalDeliverables: [
      'Current-state assessment & bottleneck summary',
      'Build-vs-buy options matrix in executive language',
      'Phased implementation roadmap with priorities',
      'Risk considerations & scoping brief for execution teams',
    ],
    techStack: ['Architecture Reviews', 'Cloud Strategy', 'Process Mapping', 'Build-vs-Buy Matrices', 'Security Hygiene', 'Roadmaps'],
    processSteps: [
      {
        phase: '01',
        title: 'Executive Discovery & Context',
        description: 'Understand business objectives, team capacity, budget constraints, and current tooling.',
      },
      {
        phase: '02',
        title: 'Gap & Option Assessment',
        description: 'Compare practical approaches honestly — weighing complexity, cost, and maintainability.',
      },
      {
        phase: '03',
        title: 'Phased Roadmap Preparation',
        description: 'Organize prioritized recommendations into logical implementation phases.',
      },
      {
        phase: '04',
        title: 'Decision Alignment & Support',
        description: 'Walk leadership through trade-offs and refine scope for confident execution.',
      },
    ],
    faqs: [
      {
        question: 'Is IT consulting useful even if we don’t build software with AscardX Era?',
        answer:
          'Yes. Advisory engagements help leadership clarify requirements and avoid mismatched platforms regardless of which internal or external team executes the build.',
      },
      {
        question: 'Will recommendations be full of confusing technical jargon?',
        answer:
          'No. Options, trade-offs, and risks are summarized in plain business terms alongside technical details when needed.',
      },
      {
        question: 'How do you approach build-vs-buy decisions?',
        answer:
          'If a reliable existing tool covers 90% of needs cleanly, we say so honestly. Custom builds are recommended where unique workflows genuinely justify it.',
      },
    ],
    approachNote:
      'Our consulting ethos is vendor-neutral and grounded in honest assessments of organizational readiness, budget, and maintainability.',
    evaluationFocus: 'Measured on decision clarity, risk visibility, realistic phasing, and alignment between IT choices and business strategy.',
    idealFor: [
      'Established Companies',
      'Organizations Seeking Digital Transformation',
      'Professional Service Providers',
      'Small & Medium-Sized Businesses',
    ],
    relatedSlugs: ['business-technology-solutions', 'custom-software-development', 'ai-automation-solutions'],
  },
  {
    id: 'business-technology-solutions',
    index: '12',
    slug: 'business-technology-solutions',
    name: 'Business Technology Solutions',
    shortName: 'Business Tech Solutions',
    category: 'Strategy & Enterprise',
    tagline: 'Integrated digital ecosystems connecting people, processes, and modern platforms.',
    purpose:
      'Growing organizations often outgrow isolated tools and disconnected workflows. Our Business Technology Solutions service brings together software, web platforms, automation, and strategic advisory to create cohesive operational ecosystems built for efficiency and clarity.',
    summary:
      'End-to-end digital enablement combining systems integration, workflow modernization, and scalable business infrastructure.',
    icon: 'Layers',
    benefits: [
      {
        title: 'Connected Operations',
        description:
          'Reduce silos by aligning customer-facing websites, internal records, and operational tools.',
      },
      {
        title: 'Stronger Decision Visibility',
        description:
          'Organized digital processes make it easier for leadership to track requests, projects, and priorities.',
      },
      {
        title: 'Standardized Workflows',
        description:
          'Create repeatable digital processes across teams as headcount and client volume expand.',
      },
      {
        title: 'Single Strategic Partner',
        description:
          'Coordinate engineering, design, automation, and consulting under one unified technology direction.',
      },
    ],
    capabilities: [
      'Multi-tool ecosystem design and workflow integration planning',
      'CRM, portal, and digital inquiry pipeline alignment',
      'Operational dashboard and reporting structure planning',
      'Digital modernization programs for growing organizations',
      'Cross-departmental collaboration tooling setup',
      'Standard operating documentation for digital systems',
      'Governance, role clarity, and team onboarding support',
    ],
    applications: [
      'Connecting public websites directly into structured CRM workflows',
      'Consolidating fragmented team trackers into unified platforms',
      'Modernizing administrative operations in healthcare or education',
      'Supporting multi-department coordination for expanding companies',
    ],
    typicalDeliverables: [
      'Unified ecosystem diagram showing data & workflow paths',
      'Configured integrations connecting front-end & internal tools',
      'Role & governance documentation for departments',
      'Phased adoption & onboarding checklist',
    ],
    techStack: ['CRM Alignment', 'Webhooks & APIs', 'Internal Portals', 'Process Automation', 'Role Governance', 'Cloud Tooling'],
    processSteps: [
      {
        phase: '01',
        title: 'Cross-Team Systems Audit',
        description: 'Map every tool, spreadsheet, and handoff where information slows down or gets duplicated.',
      },
      {
        phase: '02',
        title: 'Integrated Ecosystem Blueprint',
        description: 'Design how customer touchpoints, CRM records, approvals, and reporting connect.',
      },
      {
        phase: '03',
        title: 'Phased Integration & Rollout',
        description: 'Implement improvements incrementally so daily operations continue smoothly.',
      },
      {
        phase: '04',
        title: 'Enablement & Documentation',
        description: 'Document clear workflows, permissions, and onboarding guides for sustainable adoption.',
      },
    ],
    faqs: [
      {
        question: 'Can we adopt digital improvements without disrupting daily business?',
        answer:
          'Yes. Ecosystems are rolled out incrementally — modernizing one priority workflow at a time with clear handover before expanding.',
      },
      {
        question: 'How is this different from standalone web development?',
        answer:
          'Standalone web builds focus on the site itself; Business Technology Solutions connect websites, CRMs, internal workflows, automation, and governance into one cohesive operating picture.',
      },
      {
        question: 'Is this suitable for small and mid-sized organizations?',
        answer:
          'Yes. Right-sized digital infrastructure helps growing teams stay organized early without unnecessary enterprise bloat.',
      },
    ],
    approachNote:
      'We design business technology ecosystems incrementally so organizations can adopt improvements smoothly without disrupting core operations.',
    evaluationFocus: 'Evaluated on reduced data silos, smoother cross-team handoffs, operational visibility, and sustainable team adoption.',
    idealFor: [
      'Organizations Seeking Digital Transformation',
      'Established Companies',
      'Healthcare Organizations',
      'Educational Institutions',
    ],
    relatedSlugs: ['it-consulting', 'custom-software-development', 'ai-automation-solutions'],
  },
];

export const getServiceBySlug = (slug: string | undefined): ServiceItem | undefined =>
  SERVICES.find((s) => s.slug === slug);
