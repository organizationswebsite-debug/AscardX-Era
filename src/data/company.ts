export interface CoreValue {
  index: string;
  name: string;
  description: string;
  icon:
    | 'Lightbulb'
    | 'Cpu'
    | 'Award'
    | 'Sparkles'
    | 'ShieldCheck'
    | 'Users'
    | 'HeartHandshake'
    | 'BookOpen';
}

export interface AudienceSegment {
  slug: string;
  title: string;
  summary: string;
  focusAreas: string[];
  recommendedServices: string[];
  icon:
    | 'Rocket'
    | 'Building2'
    | 'Landmark'
    | 'Stethoscope'
    | 'GraduationCap'
    | 'ShoppingBag'
    | 'Briefcase'
    | 'RefreshCw';
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export const COMPANY = {
  name: 'AscardX Era',
  parentOrganization: 'Moaz Group of Companies',
  industry: 'Information Technology & Digital Solutions',
  officialWebsite: 'https://www.ascardxera.com',
  crmPortalUrl: 'https://ascardx-era-crm.vercel.app',
  tagline: 'Innovation. Intelligence. Impact.',
  identity: 'Empowering Future Tech Leaders.',
  philosophy:
    "We don't just build digital products; we aim to create intelligent solutions that move businesses forward.",
  overview:
    'AscardX Era is an Information Technology and Digital Solutions company operating under Moaz Group of Companies. We focus on helping businesses, startups, entrepreneurs, and organizations transform ideas into practical digital solutions through modern technology, creativity, and intelligent innovation.',
  positioning:
    'Built as a professional, forward-thinking corporate technology partner serving local and international organizations — focused on strengthening digital presence, improving operational efficiency, automating workflows, and supporting sustainable growth.',
  vision:
    'To become a recognized and trusted technology company that empowers businesses through innovation, intelligent solutions, and meaningful digital transformation.',
  mission:
    'To deliver creative, reliable, and scalable technology solutions that solve real business challenges, improve digital experiences, and help organizations achieve sustainable growth.',
  contactPlaceholders: {
    email: '[Official Business Email — To Be Added]',
    phone: '[Official Contact Number — To Be Added]',
    location: '[Headquarters / Office Address — To Be Added]',
    hours: '[Business Hours & Time Zone — To Be Added]',
    linkedin: '[Official LinkedIn URL — To Be Added]',
    social: '[Verified Social Media Links — To Be Added]',
  },
} as const;

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    name: 'Innovation',
    description:
      'We approach every challenge with fresh technical thinking, exploring modern methods that create practical business value.',
    icon: 'Lightbulb',
  },
  {
    index: '02',
    name: 'Intelligence',
    description:
      'We design systems and digital strategies informed by structured logic, clarity, and smart automation opportunities.',
    icon: 'Cpu',
  },
  {
    index: '03',
    name: 'Excellence',
    description:
      'We hold our architecture, design craftsmanship, and communication to high corporate standards from discovery to delivery.',
    icon: 'Award',
  },
  {
    index: '04',
    name: 'Creativity',
    description:
      'We pair disciplined engineering with distinctive visual and experiential design so brands stand apart with purpose.',
    icon: 'Sparkles',
  },
  {
    index: '05',
    name: 'Integrity',
    description:
      'We communicate honestly about capabilities, scope, timelines, and trade-offs — building relationships grounded in trust.',
    icon: 'ShieldCheck',
  },
  {
    index: '06',
    name: 'Collaboration',
    description:
      'We work closely with stakeholders as a long-term technology partner, aligning every technical decision with business goals.',
    icon: 'Users',
  },
  {
    index: '07',
    name: 'Customer Satisfaction',
    description:
      'Success is defined by how clearly our solutions address real operational needs and support the people who use them.',
    icon: 'HeartHandshake',
  },
  {
    index: '08',
    name: 'Continuous Learning',
    description:
      'Technology moves quickly. We stay committed to evolving our skills, tools, and engineering practices over time.',
    icon: 'BookOpen',
  },
];

export const BRAND_PERSONALITY_TRAITS = [
  'Professionalism',
  'Technological Excellence',
  'Innovation',
  'Intelligence',
  'Creativity',
  'Trustworthiness',
  'Modern Thinking',
  'Premium Quality',
] as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Alignment',
    subtitle: 'Understanding the business context',
    description:
      'We begin by clarifying objectives, users, operational workflows, and constraints so technology decisions serve genuine business priorities.',
    deliverables: ['Requirement brief', 'Scope & priority alignment', 'Technical feasibility review'],
  },
  {
    step: '02',
    title: 'Architecture & Experience Design',
    subtitle: 'Blueprinting before building',
    description:
      'We define information architecture, system structure, user journeys, and visual direction to reduce friction before development starts.',
    deliverables: ['System architecture plan', 'Wireframes & UI direction', 'Milestone roadmap'],
  },
  {
    step: '03',
    title: 'Engineering & Implementation',
    subtitle: 'Structured, scalable execution',
    description:
      'Solutions are built with clean engineering practices, responsive interfaces, and modular architecture designed for maintainability and growth.',
    deliverables: ['Iterative builds', 'Quality & usability reviews', 'Integration setup'],
  },
  {
    step: '04',
    title: 'Launch & Continuous Evolution',
    subtitle: 'Supporting long-term digital readiness',
    description:
      'Following deployment, we focus on documentation, performance readiness, and clear recommendations for future enhancements and optimization.',
    deliverables: ['Deployment readiness', 'Operational handover', 'Optimization roadmap'],
  },
];

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    slug: 'startups-and-entrepreneurs',
    title: 'Startups & Entrepreneurs',
    summary:
      'Turning early concepts into structured digital products, credible brand identities, and launch-ready platforms built to evolve.',
    focusAreas: [
      'Product prototyping and MVP web or mobile platforms',
      'Cohesive brand identity and investor-ready web presence',
      'Lean workflow automation to keep small teams focused',
    ],
    recommendedServices: ['web-development', 'ui-ux-design', 'graphic-design-brand-identity', 'mobile-application-development'],
    icon: 'Rocket',
  },
  {
    slug: 'small-and-medium-businesses',
    title: 'Small & Medium-Sized Businesses',
    summary:
      'Modernizing day-to-day operations, strengthening online credibility, and creating measurable digital channels for sustainable growth.',
    focusAreas: [
      'Corporate websites designed to generate structured inquiries',
      'Workflow streamlining and practical business automation',
      'Search visibility and multi-channel digital marketing',
    ],
    recommendedServices: ['web-development', 'ai-automation-solutions', 'search-engine-optimization', 'digital-marketing'],
    icon: 'Building2',
  },
  {
    slug: 'established-companies',
    title: 'Established Companies',
    summary:
      'Supporting complex organizational requirements with custom software architecture, technology advisory, and modernized digital ecosystems.',
    focusAreas: [
      'Custom internal platforms and operational software',
      'Technology roadmap planning and IT consulting',
      'Unified digital presence across teams and business units',
    ],
    recommendedServices: ['custom-software-development', 'it-consulting', 'business-technology-solutions', 'ai-automation-solutions'],
    icon: 'Landmark',
  },
  {
    slug: 'healthcare-organizations',
    title: 'Healthcare Organizations',
    summary:
      'Designing clear, accessible digital platforms and structured operational systems that support patient communication and administrative clarity.',
    focusAreas: [
      'Accessible information portals and appointment inquiry flows',
      'Process automation for administrative coordination',
      'Clear UI/UX tailored for trust and ease of navigation',
    ],
    recommendedServices: ['web-development', 'ui-ux-design', 'custom-software-development', 'business-technology-solutions'],
    icon: 'Stethoscope',
  },
  {
    slug: 'educational-institutions',
    title: 'Educational Institutions',
    summary:
      'Helping schools, institutes, and learning organizations improve digital communication, admissions visibility, and internal workflows.',
    focusAreas: [
      'Structured institutional websites and program portals',
      'Digital branding and outreach strategy',
      'Custom workflow tools for administration and engagement',
    ],
    recommendedServices: ['wordpress-development', 'web-development', 'digital-marketing', 'business-technology-solutions'],
    icon: 'GraduationCap',
  },
  {
    slug: 'retail-and-ecommerce',
    title: 'Retail & E-commerce Businesses',
    summary:
      'Building conversion-minded online storefronts, streamlined product experiences, and visibility strategies tailored to modern digital shoppers.',
    focusAreas: [
      'Online store architecture and responsive checkout journeys',
      'Search engine optimization for product and category discovery',
      'Brand visual systems and promotional creative direction',
    ],
    recommendedServices: ['e-commerce-development', 'ui-ux-design', 'search-engine-optimization', 'digital-marketing'],
    icon: 'ShoppingBag',
  },
  {
    slug: 'professional-service-providers',
    title: 'Professional Service Providers',
    summary:
      'Positioning consultancies, firms, and independent practices with authoritative digital platforms that communicate credibility clearly.',
    focusAreas: [
      'Executive-grade corporate websites and capability showcases',
      'Lead capture flows aligned with consultation workflows',
      'Consistent brand identity across web and print collateral',
    ],
    recommendedServices: ['web-development', 'graphic-design-brand-identity', 'search-engine-optimization', 'it-consulting'],
    icon: 'Briefcase',
  },
  {
    slug: 'digital-transformation',
    title: 'Organizations Seeking Digital Transformation',
    summary:
      'Guiding organizations ready to transition from fragmented manual processes toward cohesive, scalable, and intelligent technology foundations.',
    focusAreas: [
      'Assessment of manual workflows and modernization opportunities',
      'Integration of intelligent automation and custom systems',
      'Phased technology planning aligned with organizational readiness',
    ],
    recommendedServices: ['it-consulting', 'business-technology-solutions', 'ai-automation-solutions', 'custom-software-development'],
    icon: 'RefreshCw',
  },
];

export const EDUCATIONAL_INITIATIVE = {
  title: 'Community Learning & Free Educational Workshops',
  label: 'Separate Community Initiative',
  disclaimer:
    'AscardX Era is a commercial Information Technology & Digital Solutions company — not an academy or educational institution. Our free educational workshops operate strictly as a separate community initiative alongside our core commercial services.',
  summary:
    'Alongside delivering technology solutions for businesses, AscardX Era supports free educational workshops and learning initiatives aimed at helping students and aspiring professionals develop practical digital skills.',
  focusAreas: [
    {
      title: 'Practical Digital Foundations',
      description:
        'Workshops designed to bridge theoretical understanding and real-world digital problem solving.',
    },
    {
      title: 'Exposure to Modern Technology',
      description:
        'Introductory learning sessions exploring contemporary tools in software, web technologies, design, and intelligent automation.',
    },
    {
      title: 'Skill Development for Emerging Talent',
      description:
        'Supporting students and early-stage learners in building confidence and foundational capabilities for the modern digital economy.',
    },
  ],
  schedulePlaceholder:
    '[Upcoming Workshop Dates, Topics & Registration Details — To Be Published Once Verified]',
};
