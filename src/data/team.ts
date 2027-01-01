export interface TeamMember {
  id: string;
  code: string;
  name: string;
  role: string;
  department: 'Leadership' | 'Engineering & AI' | 'Design & Brand' | 'Growth' | 'Strategy';
  bio: string;
  focus: string[];
  photoUrl?: string;
  linkedinUrl?: string;
  email?: string;
  isPlaceholder?: boolean;
}

/**
 * AscardX Era Team Roster.
 * Replace each placeholder entry with verified team member names, photos, and links.
 * Optional fields (`photoUrl`, `linkedinUrl`, `email`) render automatically once populated.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'founder-leadership',
    code: 'TM.01',
    name: '[Name — To Be Added]',
    role: 'Founder & Executive Leadership',
    department: 'Leadership',
    bio: 'Guides company vision, corporate positioning under Moaz Group of Companies, and long-term strategic partnerships.',
    focus: ['Vision & Strategy', 'Partnerships'],
    isPlaceholder: true,
  },
  {
    id: 'engineering-lead',
    code: 'TM.02',
    name: '[Name — To Be Added]',
    role: 'Software & Web Engineering Lead',
    department: 'Engineering & AI',
    bio: 'Oversees architecture, full-stack web platforms, custom software systems, and maintainable engineering practices.',
    focus: ['Web Platforms', 'Custom Software'],
    isPlaceholder: true,
  },
  {
    id: 'ai-automation-lead',
    code: 'TM.03',
    name: '[Name — To Be Added]',
    role: 'AI & Automation Specialist',
    department: 'Engineering & AI',
    bio: 'Designs practical workflow automation, CRM integrations, and responsible AI-assisted business tooling.',
    focus: ['AI Workflows', 'API Integrations'],
    isPlaceholder: true,
  },
  {
    id: 'design-brand-lead',
    code: 'TM.04',
    name: '[Name — To Be Added]',
    role: 'UI/UX & Brand Identity Lead',
    department: 'Design & Brand',
    bio: 'Shapes intuitive user experiences, scalable design systems, and distinctive corporate visual identities.',
    focus: ['UI/UX Systems', 'Brand Identity'],
    isPlaceholder: true,
  },
  {
    id: 'growth-seo-lead',
    code: 'TM.05',
    name: '[Name — To Be Added]',
    role: 'Digital Marketing & SEO Strategist',
    department: 'Growth',
    bio: 'Aligns ethical search optimization, digital communication strategy, and audience-focused outreach campaigns.',
    focus: ['Technical SEO', 'Digital Strategy'],
    isPlaceholder: true,
  },
  {
    id: 'consulting-ops-lead',
    code: 'TM.06',
    name: '[Name — To Be Added]',
    role: 'IT Consulting & Client Operations',
    department: 'Strategy',
    bio: 'Coordinates requirements discovery, business technology roadmaps, and structured CRM-backed client workflows.',
    focus: ['IT Advisory', 'CRM Operations'],
    isPlaceholder: true,
  },
];
