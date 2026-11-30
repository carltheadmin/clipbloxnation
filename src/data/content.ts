export const links = {
  discord: 'https://discord.gg/Z5Gt5Rvgd9',
  whop: 'https://whop.com/clipbloxnation',
  business: 'https://clipblox-business-portfolio.vercel.app/',
  email: 'mailto:clipbloxnation@gmail.com',
  emailAddress: 'clipbloxnation@gmail.com',
} as const;

// Published network community size, as stated in the official business portfolio.
// This is not an active-campaign creator count. Update this value when verified.
export const networkMembers = '2,700+';

export const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Tutorials', id: 'tutorials' },
  { label: 'Campaigns', id: 'campaigns' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'For Brands', id: 'brands' },
];

export const socialChannels = [
  { name: 'Discord', category: 'THE COMMUNITY HUB', description: 'Campaigns, conversations, and your way in.', url: links.discord, handle: 'Join the conversation' },
  { name: 'Whop', category: 'THE CREATOR HUB', description: 'Explore ClipBlox Nation.', url: links.whop, handle: 'clipbloxnation' },
  { name: 'TikTok', category: 'SHORT-FORM CONTENT', description: 'Find us on the For You page.', url: 'https://www.tiktok.com/@clipblox.agency', handle: '@clipblox.agency' },
  { name: 'YouTube', category: 'THE VIDEO CHANNEL', description: 'Subscribe to the ClipBlox channel.', url: 'https://youtube.com/@clipbloxagency?si=A2mg0I0-7TKgLfss', handle: '@clipbloxagency' },
  { name: 'X', category: 'NETWORK UPDATES', description: 'The latest from our corner of the internet.', url: 'https://x.com/clipbloxnation', handle: '@clipbloxnation' },
];

export type Project = {
  id: string;
  number: string;
  brand: string;
  title: string;
  description: string;
  categories: ('campaigns' | 'collaborations' | 'clips')[];
  platforms: string[];
  thumbnail: string | null;
  videoUrl: string | null;
  caseStudyUrl: string;
  cover: 'nilo' | 'revix';
};

// Only publicly documented work is featured. These are case-study links, not
// invented video links. Add an approved thumbnail and videoUrl to publish a clip.
export const projects: Project[] = [
  {
    id: 'nilo-clip-and-earn',
    number: '01',
    brand: 'Nilo.io',
    title: 'Nilo Clip & Earn',
    description: 'Creator-led clipping and UGC promotion, with coordinated onboarding, submission tracking, and distribution across three short-form platforms.',
    categories: ['campaigns', 'collaborations'],
    platforms: ['TikTok', 'Instagram Reels', 'YouTube Shorts'],
    thumbnail: null,
    videoUrl: null,
    caseStudyUrl: 'https://docs.google.com/document/d/1h132yiEB78FdAz0Fu31Z8VbBq0-cTqrN/edit?usp=sharing',
    cover: 'nilo',
  },
  {
    id: 'revix-private-campaign',
    number: '02',
    brand: 'Revix',
    title: 'Private Clipping Campaign',
    description: 'A structured private campaign supported by creator coordination, content guidelines, submission management, and campaign reporting.',
    categories: ['campaigns', 'collaborations'],
    platforms: ['TikTok', 'Instagram Reels', 'YouTube Shorts'],
    thumbnail: null,
    videoUrl: null,
    caseStudyUrl: 'https://docs.google.com/document/d/1-J8Xaj-_BxtEAi70RkcoLjx1hsh2k9sr/edit?usp=sharing',
    cover: 'revix',
  },
];

export const portfolioFilters = [
  { id: 'all', label: 'All work' },
  { id: 'campaigns', label: 'Campaigns' },
  { id: 'clips', label: 'Creator clips' },
  { id: 'collaborations', label: 'Collaborations' },
];

export const faqs = [
  {
    question: 'What is ClipBlox?',
    answer: 'ClipBlox is a Roblox-focused clipping network connecting creators, clippers, and brands through short-form content. We bring together creator coordination, learning resources, and campaign opportunities.',
  },
  {
    question: 'How can I become a clipper?',
    answer: 'Join our official Discord, read the server guidance, and look for available campaign announcements. Follow the instructions for each campaign to create, publish, and submit your clips.',
  },
  {
    question: 'Can beginners join?',
    answer: 'Yes. Experienced editors and aspiring clippers are welcome. Start with our Learning Center to understand clipping basics, then check the official Discord for opportunities and eligibility requirements.',
  },
  {
    question: 'Where can I find new campaigns?',
    answer: 'New opportunities are announced in the official ClipBlox Discord. Check the announcements channel regularly for current campaigns, instructions, and availability.',
  },
  {
    question: 'How do public and private campaigns work?',
    answer: 'Public campaigns are open to eligible community members. Private campaigns involve selected creators or qualified clippers. Access, requirements, and payouts vary; always follow the relevant official Discord campaign instructions.',
  },
  {
    question: 'Where can I find clipping tutorials?',
    answer: 'Our Learning Center covers getting started, editing, publishing, and submissions. Open any lesson to begin. Your completed lessons are saved in this browser so you can pick up where you left off.',
  },
  {
    question: 'How can my Roblox brand partner with ClipBlox?',
    answer: 'Join our Discord and open a business inquiry through the ticket or support section. Introduce your brand and campaign objective, and our team will review it and discuss next steps. You can also email clipbloxnation@gmail.com.',
  },
  {
    question: 'Where can I contact the ClipBlox team?',
    answer: 'Use the ticket or support section in our official Discord, or email clipbloxnation@gmail.com. For campaign-specific questions, use the relevant campaign channel so the team can help with the right context.',
  },
];
