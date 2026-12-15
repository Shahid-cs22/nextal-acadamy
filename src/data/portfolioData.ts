export type ProjectCategory =
  | 'Apps'
  | 'Software'
  | 'Websites'
  | 'Web Applications'
  | 'Design'
  | 'Other';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  subCategory: string;
  pdfPage: string;
  summary?: string;
  highlights?: string[];
  metrics?: ProjectMetric[];
  image?: string;
  gallery?: string[];
  featuredSize?: 'wide' | 'tall' | 'standard';
  externalNote?: string;
  contactInfo?: string[];
}

export interface ManagementPillar {
  id: string;
  title: string;
  roleLabel: string;
  description: string;
  responsibilities: string[];
  expertise: string[];
  portfolioScope: string;
}

export const COMPANY_INFO = {
  name: 'Nextal Academy',
  academyBrand: 'Nextal Academy',
  tagline: "Here's how we turn ideas into brands",
  closingHeadline: "That's Our Journey. Let's Build Yours.",
  location: 'Based in India',
  email: 'info@nextaltechnologies.com',
  website: 'https://nextalmedia.com',
  websiteDisplay: 'nextalmedia.com',
  instagram: 'https://www.instagram.com/mustafasubuhan',
  whoWeAre:
    'Nextal Academy is a full-service technology and digital solutions company based in India, delivering data-driven strategies that help businesses grow, scale, and stay ahead in competitive markets. We specialize in digital transformation, web and app development, branding, digital marketing, performance marketing, and innovative tech solutions tailored for modern businesses.',
  whoWeAreExtended:
    'From building high-performing websites and applications to executing SEO, social media marketing, and paid advertising campaigns, our expert team creates result-oriented strategies focused on enhancing user experience, increasing visibility, generating qualified leads, and maximizing ROI.',
};

export const FOUNDER_PROFILE = {
  name: 'Mustafa Subuhan',
  designation: 'Founder, Nextal Academy',
  headline: 'Building and scaling digital ecosystems under one vision.',
  bio: "I'm Mustafa Subuhan, founder of Nextal Academy. I bridge institutional software engineering, advanced SEO algorithms, and commercial brand positioning under one roof — delivering measurable customer acquisition and enduring market leadership across India, the UAE, and the GCC.",
  photo: '/assets/mustafa-subuhan.jpg',
  regions: ['India', 'UAE', 'GCC'],
  focusAreas: [
    'Institutional Software Engineering',
    'Advanced SEO Algorithms',
    'Commercial Brand Positioning',
  ],
  socials: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/mustafasubuhan',
      type: 'instagram' as const,
    },
    {
      label: 'Website',
      url: 'https://mustafasubuhan.com/',
      type: 'website' as const,
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mustafasubuhan/',
      type: 'linkedin' as const,
    },
  ],
};

export interface ClientLogo {
  name: string;
  logo: string;
}

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'Kam Air', logo: '/assets/clients/logo-01.png' },
  { name: 'TIM Aerospace', logo: '/assets/clients/logo-02.png' },
  { name: 'Al Hadif Business Setup', logo: '/assets/clients/logo-03.png' },
  { name: 'Leisure Travel', logo: '/assets/clients/logo-04.png' },
  { name: 'Infinity Travel Holidays', logo: '/assets/clients/logo-05.png' },
  { name: 'Prime Pass', logo: '/assets/clients/logo-06.png' },
  { name: 'Ridez Delivery', logo: '/assets/clients/logo-07.png' },
  { name: 'VIARIDEZ', logo: '/assets/clients/logo-08.png' },
  { name: 'GoRidez', logo: '/assets/clients/logo-09.png' },
  { name: 'AMANAT', logo: '/assets/clients/logo-10.png' },
  { name: 'Hariesh Krishnamurthy', logo: '/assets/clients/logo-11.png' },
  { name: 'Ababeel Legal Consultants', logo: '/assets/clients/logo-12.png' },
  { name: 'ACEKO', logo: '/assets/clients/logo-13.png' },
  { name: 'HR Mentor', logo: '/assets/clients/logo-14.png' },
  { name: 'Youbuilt', logo: '/assets/clients/logo-15.png' },
  { name: 'STOWEN', logo: '/assets/clients/logo-16.png' },
  { name: 'Hexis', logo: '/assets/clients/logo-17.png' },
  { name: 'Random Panda', logo: '/assets/clients/logo-18.png' },
  { name: 'ACCOY', logo: '/assets/clients/logo-19.png' },
  { name: 'OLOI', logo: '/assets/clients/logo-20.png' },
  { name: 'Task Berry', logo: '/assets/clients/logo-21.png' },
];

export const MANAGEMENT_PILLARS: ManagementPillar[] = [
  {
    id: 'mgmt-digital-transformation',
    title: 'Digital Transformation & Strategy',
    roleLabel: 'Executive Delivery Pillar',
    description:
      'Aligns business growth objectives with scalable digital systems across multiple industries and global markets.',
    responsibilities: [
      'Data-driven growth roadmaps',
      'Cross-industry client delivery',
      'ROI-focused execution governance',
    ],
    expertise: ['Digital Transformation', 'Market Scaling', 'Client Strategy'],
    portfolioScope: '21+ Partner Brands',
  },
  {
    id: 'mgmt-engineering',
    title: 'Web, Software & App Engineering',
    roleLabel: 'Technical Leadership Pillar',
    description:
      'Oversees end-to-end architecture and delivery for mobile applications, enterprise software systems, and web platforms.',
    responsibilities: [
      'Mobile app & platform delivery',
      'Enterprise & HR software systems',
      'Web & blockchain-based builds',
    ],
    expertise: ['Mobile Apps', 'Enterprise Software', 'Web Platforms'],
    portfolioScope: '30 Listed Builds',
  },
  {
    id: 'mgmt-creative',
    title: 'Brand Identity & Creative Studio',
    roleLabel: 'Creative Direction Pillar',
    description:
      'Leads brand positioning, corporate identity systems, logo design, social media creatives, and high-reach video storytelling.',
    responsibilities: [
      'Corporate branding & print collateral',
      '14-brand social media management',
      'Multi-language video campaigns',
    ],
    expertise: ['Branding', 'Logo Systems', 'Social & Video'],
    portfolioScope: '14 Social Brands · 11 Logos',
  },
  {
    id: 'mgmt-performance',
    title: 'Marketing & Paid Media',
    roleLabel: 'Growth Operations Pillar',
    description:
      'Manages high-intent Meta Ads and Google Search/Display campaigns engineered for qualified lead generation and measurable conversions.',
    responsibilities: [
      'Google Search & Display lead generation',
      'Meta Ads reach & WhatsApp funnels',
      'CPC, CTR & conversion optimization',
    ],
    expertise: ['Meta Ads', 'Google Ads', 'Lead Generation'],
    portfolioScope: '7 Documented Ad Case Studies',
  },
];

export const VERIFIED_IMPACT_STATS = [
  {
    label: 'Peak Video Campaign Views',
    value: '12M+',
    context: 'Kam Air social video campaign',
  },
  {
    label: 'Single Meta Campaign Impressions',
    value: '784,000+',
    context: 'Dubai Trading License & Business Setup',
  },
  {
    label: 'Google Ads Qualified Leads',
    value: '126',
    context: 'Search & Display Lead Generation',
  },
  {
    label: 'Brands Managed on Social Media',
    value: '14',
    context: 'Across aviation, legal, mobility, solar & education',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-services',
    question: 'What services does Nextal Academy provide?',
    answer:
      'Nextal Academy delivers full-service digital transformation, mobile applications, enterprise software, websites and blockchain platforms, corporate branding and logo design, social media management, video production, and Meta & Google Ads campaigns.',
  },
  {
    id: 'faq-regions-industries',
    question: 'Which regions and industries do you serve?',
    answer:
      'Led by Founder Mustafa Subuhan, Nextal Academy works with businesses across India, the UAE, and the GCC—spanning aviation, legal consultancy, corporate mobility and logistics, healthcare, solar and clean energy, e-commerce, insurance, and education.',
  },
  {
    id: 'faq-results',
    question: 'What measurable results have your campaigns achieved?',
    answer:
      'Documented campaign outcomes include 12M+ peak video views (Kam Air), 784,000+ impressions on a single Meta Ads campaign, 126 qualified leads through Google Search & Display, and active social media management across 14 brands.',
  },
  {
    id: 'faq-management',
    question: 'How are projects managed from strategy to delivery?',
    answer:
      'Execution is structured across four operational pillars—Digital Transformation & Strategy, Web, Software & App Engineering, Brand Identity & Creative Studio, and Marketing & Paid Media—aligning technical engineering, SEO, and commercial brand positioning under one roof.',
  },
  {
    id: 'faq-contact',
    question: 'How can we start a project or request a consultation?',
    answer:
      'You can reach out directly at info@nextaltechnologies.com, visit nextalmedia.com, or send your enquiry using the email form in the Contact section below.',
  },
];

export const SOCIAL_MANAGED_BRANDS: string[] = [
  'Kam Air',
  'Ababeel Legal Consultant',
  'GoRidez',
  'ViaRidez',
  'GoRidez Delivery',
  'Trillium',
  'Al Nema',
  'Hariesh Krishnamurthy',
  'Kumari Solar',
  'Urjamithra',
  'Evercharge',
  'PrimePass',
  'Pioneer College',
  'Pioneer School',
];

export const LOGO_DESIGN_BRANDS: string[] = [
  'artio services',
  'AUROK Project Management Services',
  'Freshtohand (Organic Vegetables & Fruits)',
  'GCAVALLI Commercial Brokers',
  'AEROSPARES (Aircraft Spare Parts & Components Trading)',
  'Al qowa Al khadra (Transport by heavy trucks LLC)',
  'Leaving Cert Maths',
  'EazyCleanup',
  'RadiCal Academy of Sciences',
  'AL EDARIYA Restaurants Management',
  'TRUE BALANCE (For animals & Birds Feed Trading Co. LLC)',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  // Featured Rich Case Studies & Visual Showcases first in Bento order
  {
    id: 'perf-dubai-business-setup',
    title: 'Dubai Trading License & Business Setup Brand',
    category: 'Other',
    subCategory: 'Performance Marketing · Meta Ads',
    pdfPage: 'Page 13',
    featuredSize: 'wide',
    image: '/assets/pdf/page-13.png',
    summary:
      'Meta Ads campaign designed to scale enquiries and dominate the Dubai business setup niche.',
    highlights: [
      'Goal: Scale enquiries and dominate the Dubai business setup niche',
      'Platform: Meta Ads Manager campaign execution',
    ],
    metrics: [
      { label: 'Reach', value: '395,000+' },
      { label: 'Impressions', value: '784,000+' },
    ],
  },
  {
    id: 'design-tim-aerospace',
    title: 'TIM Aerospace MRO DWC',
    category: 'Design',
    subCategory: 'Branding Design',
    pdfPage: 'Page 11',
    featuredSize: 'tall',
    image: '/assets/pdf/page-11.png',
    summary:
      'Corporate branding and capability showcase for TIM Aerospace MRO DWC — "A New Benchmark in Aviation Maintenance".',
    highlights: [
      'Highlighted one of the largest independent MRO hangars in the Middle East (18,000 SQM)',
      'Core brand pillars presented: Sustainability, Safety, Location, Innovation',
    ],
  },
  {
    id: 'social-kam-air',
    title: 'Kam Air (@flykamair)',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 7',
    featuredSize: 'standard',
    image: '/assets/projects/kam-air-social.webp',
    gallery: ['/assets/projects/kam-air-social.webp', '/assets/pdf/page-7.png'],
    summary:
      'Airline social media management and route campaign creatives covering Kabul to Delhi, Doha, Riyadh, and Kam Air Cargo.',
    highlights: [
      'Route campaigns: Kabul to Delhi, Kabul to Doha, Kabul to Riyadh',
      'Kam Air Cargo promotional creatives',
    ],
    metrics: [
      { label: 'Instagram Followers', value: '111K' },
      { label: 'Posts Managed', value: '2,784' },
    ],
    contactInfo: ['kamair.com', '@flykamair'],
  },
  {
    id: 'perf-google-search-display',
    title: 'Search & Display Campaigns – Lead Generation',
    category: 'Other',
    subCategory: 'Performance Marketing · Google Ads',
    pdfPage: 'Pages 16–17, 19',
    featuredSize: 'standard',
    image: '/assets/pdf/page-16.png',
    summary:
      'Google Search and Display lead generation campaign delivering high-volume clicks and qualified leads.',
    metrics: [
      { label: 'Impressions', value: '124,000+' },
      { label: 'Clicks', value: '3,800+' },
      { label: 'Quality Leads', value: '126' },
      { label: 'Ad Spend', value: '₹60,000+' },
      { label: 'Avg Cost / Conv.', value: '₹476' },
    ],
  },
  {
    id: 'video-campaigns-suite',
    title: 'Video Production & Social Reels Suite',
    category: 'Other',
    subCategory: 'Video Marketing · 12 Campaigns',
    pdfPage: 'Pages 9–10',
    featuredSize: 'wide',
    image: '/assets/pdf/page-9.png',
    gallery: ['/assets/pdf/page-9.png', '/assets/pdf/page-10.png'],
    summary:
      'Multi-brand short-form and corporate video campaigns spanning aviation, mobility, UAE legal awareness, regional reels, and LinkedIn B2B.',
    highlights: [
      'Kam Air: 12M views (Persian/Dari), 181K views ("Connecting Our Heart"), 170K views (flight reel)',
      'Viaridez: 6,562 views ("Safe, Comfortable, On Time"), 2,087 views (Toyota Coaster)',
      'UAE Legal & Labour Awareness: 22.2K, 14.5K ("Tenant vs Owner"), and 5,923 views',
      'Regional & Lifestyle Reels: 246K, 21.7K ("Balcony Gardeners"), and 21.1K views',
      'TIM Aerospace LinkedIn MRO Middle East 2026: 141 reactions, 3 comments, 12 reposts',
    ],
    metrics: [
      { label: 'Top Reel Views', value: '12M' },
      { label: 'Total Video Items', value: '12' },
    ],
  },
  {
    id: 'social-viaridez',
    title: 'Viaridez Corporate Mobility',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 8',
    featuredSize: 'standard',
    image: '/assets/projects/viaridez-social.jpg',
    gallery: ['/assets/projects/viaridez-social.jpg', '/assets/pdf/page-8.png'],
    summary:
      'UAE & Kuwait employee transportation and tech-driven fleet social media creatives.',
    highlights: [
      'Campaigns: "Seamless Office Rides in UAE", "Engineered for Daily Operations", "Dubai Coming Soon"',
      'Corporate Bus Service: Ajman Lulu Centre ↔ Union Metro Station',
      'Tech-Driven Fleet showcase: GPS tracking, booking app, fleet dashboard',
    ],
    contactInfo: ['viaridez.ae', 'info@viaridez.ae'],
  },
  {
    id: 'design-logo-collection',
    title: 'Logo Design Portfolio (11 Brands)',
    category: 'Design',
    subCategory: 'Logo & Visual Identity',
    pdfPage: 'Page 12',
    featuredSize: 'standard',
    image: '/assets/pdf/page-12.png',
    gallery: [
      '/assets/pdf/page-12.png',
      '/assets/projects/al-qowa-al-khadra.jpg',
      '/assets/projects/gcavalli-logo.jpg',
      '/assets/projects/aerospares-logo.jpg',
    ],
    summary:
      'Custom brand marks and logotypes designed across logistics, aviation spares, commercial brokerage, education, and F&B.',
    highlights: LOGO_DESIGN_BRANDS,
    metrics: [{ label: 'Logos Delivered', value: '11' }],
  },
  {
    id: 'design-logitrust',
    title: 'Logitrust Global Shipping Management',
    category: 'Design',
    subCategory: 'Branding Design',
    pdfPage: 'Page 11',
    featuredSize: 'standard',
    image: '/assets/pdf/page-11.png',
    summary:
      'Corporate branding layout featuring Mission, Vision, and Why Choose Logitrust positioning.',
    contactInfo: ['logittrust.co', 'info@logittrust.co', '+971 54 202 3392'],
  },
  {
    id: 'design-new-royal-medical',
    title: 'New Royal Medical And Dental Center L.L.C',
    category: 'Design',
    subCategory: 'Branding Design · Healthcare',
    pdfPage: 'Page 11',
    featuredSize: 'standard',
    image: '/assets/pdf/page-11.png',
    summary:
      'Healthcare brand collateral ("Your Health Is Our Priority") and doctor directory poster for Ras Al Khaimah, UAE.',
    contactInfo: ['Qawassim Corniche, Ras Al Khaimah, UAE', 'frontoffice@nrmdc.ae', '+971 7 2212050'],
  },
  {
    id: 'social-trillium',
    title: 'Trillium Financial Broker',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 7',
    featuredSize: 'standard',
    image: '/assets/pdf/page-7.png',
    summary:
      'Financial markets, equities, and crypto trading educational and market-update creatives.',
    highlights: [
      'Featured creatives: "Multi-Billion-Dollar Stock Moves", "Update for Brokers Traders", "How Bull and Bear", "Meta Stock Moves Big"',
    ],
    metrics: [
      { label: 'Followers', value: '1,277' },
      { label: 'Posts', value: '257' },
    ],
    contactInfo: ['trilliumfinancialbroker.in'],
  },
  {
    id: 'social-ababeel-legal',
    title: 'Ababeel Legal Consultant',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 8',
    featuredSize: 'standard',
    image: '/assets/projects/ababeel-legal-social.jpg',
    gallery: ['/assets/projects/ababeel-legal-social.jpg', '/assets/pdf/page-8.png'],
    summary:
      'UAE legal and business consultancy social media creatives covering freelancing, corporate shares, and property regulations.',
    highlights: [
      'Topics: Freelancing in UAE, Selling Shares, Business Identity, Fake Property Agents in Dubai',
    ],
    metrics: [
      { label: 'Followers', value: '524' },
      { label: 'Posts', value: '31' },
    ],
    contactInfo: ['ababeellegal.com', 'info@ababeellegal.com', '+971567996644'],
  },
  {
    id: 'social-goridez-delivery',
    title: 'GoRidez Delivery (توصيل)',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 6',
    featuredSize: 'standard',
    image: '/assets/projects/goridez-delivery-social.jpg',
    summary:
      'Logistics and parcel delivery social media campaign creatives highlighting real-time package tracking and AI-powered route planning.',
    contactInfo: ['goridezdelivery.com', 'info@goridezdelivery.com'],
  },
  {
    id: 'social-evercharge',
    title: 'Evercharge Solar',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 6',
    featuredSize: 'standard',
    image: '/assets/projects/evercharge-social.jpg',
    summary:
      'Clean energy and solar power social media creatives focused on residential and commercial electricity savings.',
    contactInfo: ['evercharge.one'],
  },
  {
    id: 'social-pioneer-college',
    title: 'Pioneer Kumaraswamy College',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 6',
    featuredSize: 'standard',
    image: '/assets/projects/pioneer-college-social.jpg',
    summary:
      'Educational institution social media campaign creatives spanning admissions, student inspiration, and campus milestones.',
    contactInfo: ['pkc.edu.in'],
  },
  {
    id: 'social-pioneer-school',
    title: 'The Pioneer School',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 6',
    featuredSize: 'standard',
    image: '/assets/projects/pioneer-school-social.jpg',
    summary:
      'School admissions, scholarship announcements, festival creatives, and inter-house debate campaigns.',
  },
  {
    id: 'social-hariesh-krishnamurthy',
    title: 'Hariesh Krishnamurthy',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 6',
    featuredSize: 'standard',
    image: '/assets/projects/hariesh-krishnamurthy-social.jpg',
    summary:
      'Gardening, sustainability, and community social media creatives and festival campaigns.',
    contactInfo: ['harieshkrishnamurthy.com'],
  },
  {
    id: 'social-kumari-solar',
    title: 'Kumari Solar',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 6',
    featuredSize: 'standard',
    image: '/assets/projects/kumari-solar-social.jpg',
    summary:
      'Regional Tamil solar installation showcases and residential/commercial clean energy campaign creatives.',
  },
  {
    id: 'social-urjamithra',
    title: 'Urjamithra Solar',
    category: 'Design',
    subCategory: 'Social Media Creatives',
    pdfPage: 'Page 6',
    featuredSize: 'standard',
    image: '/assets/projects/urjamithra-social.jpg',
    summary:
      'Regional Malayalam solar engineering, installation, and festive brand awareness creatives.',
  },
  {
    id: 'perf-waves-it',
    title: 'Waves IT Services – Lead Generation & Brand Reach',
    category: 'Other',
    subCategory: 'Performance Marketing · Meta Ads',
    pdfPage: 'Page 14',
    featuredSize: 'standard',
    image: '/assets/pdf/page-14.png',
    summary:
      'Meta Ads campaign focused on generating qualified leads and expanding brand reach for IT services.',
    metrics: [
      { label: 'Reach', value: '67,000+' },
      { label: 'Impressions', value: '174,000+' },
      { label: 'Ad Spend', value: '₹16,124' },
    ],
  },
  {
    id: 'perf-multi-product-whatsapp',
    title: 'Multi-Product Brand – WhatsApp & Traffic Campaigns',
    category: 'Other',
    subCategory: 'Performance Marketing · Meta Ads',
    pdfPage: 'Pages 14–15',
    featuredSize: 'standard',
    image: '/assets/pdf/page-14.png',
    summary:
      'Direct-response campaign engineered to drive WhatsApp enquiries and website traffic on a lean budget.',
    metrics: [
      { label: 'Reach', value: '34,000+' },
      { label: 'Impressions', value: '91,000+' },
      { label: 'Link Clicks', value: '300+' },
      { label: 'WhatsApp Chats', value: '50+' },
      { label: 'Ad Spend', value: '₹1,081' },
    ],
  },
  {
    id: 'perf-uae-google-search',
    title: 'Website Traffic & Lead Generation – UAE',
    category: 'Other',
    subCategory: 'Performance Marketing · Google Search',
    pdfPage: 'Page 15',
    featuredSize: 'standard',
    image: '/assets/pdf/page-15.png',
    summary: 'Google Search campaign targeting UAE traffic and lead generation.',
    metrics: [
      { label: 'Impressions', value: '30,000+' },
      { label: 'Clicks', value: '1,000+' },
      { label: 'Quality Leads', value: '28' },
      { label: 'Ad Spend', value: 'AED 5,600+' },
      { label: 'Avg Cost / Conv.', value: 'AED 200' },
    ],
  },
  {
    id: 'perf-traffic-overview',
    title: 'Website Traffic Campaign – Performance Overview',
    category: 'Other',
    subCategory: 'Performance Marketing · Google Search',
    pdfPage: 'Page 16',
    featuredSize: 'standard',
    image: '/assets/pdf/page-16.png',
    summary: 'High-volume Google Search traffic campaign with optimized cost-per-click.',
    metrics: [
      { label: 'Impressions', value: '125,000+' },
      { label: 'Clicks', value: '3,800+' },
      { label: 'Avg CPC', value: '₹15.49' },
      { label: 'Ad Spend', value: '₹60,000' },
    ],
  },
  {
    id: 'perf-search-conversions',
    title: 'Search Campaign – Performance Overview (Conversions)',
    category: 'Other',
    subCategory: 'Performance Marketing · Google Search',
    pdfPage: 'Pages 17–18',
    featuredSize: 'standard',
    image: '/assets/pdf/page-18.png',
    summary:
      'Conversion-tracked Google Search campaign delivering 56 verified conversions at a 4.73% conversion rate.',
    metrics: [
      { label: 'Impressions', value: '22,585' },
      { label: 'Clicks', value: '1,185' },
      { label: 'CTR', value: '5.25%' },
      { label: 'Conversions', value: '56' },
      { label: 'Conv. Rate', value: '4.73%' },
      { label: 'Cost / Conv.', value: '₹1,530' },
      { label: 'Ad Spend', value: '₹85,700' },
    ],
  },

  // App Works
  { id: 'app-random-panda', title: 'Random Panda', category: 'Apps', subCategory: 'App Works', pdfPage: 'Page 3', image: '/assets/projects/random-panda.jpg' },
  { id: 'app-youbuilt', title: 'Youbuilt', category: 'Apps', subCategory: 'App Works', pdfPage: 'Page 3', image: '/assets/projects/youbuilt.jpg' },

  // Software Works
  { id: 'sw-kdisc', title: 'K-DISC', category: 'Software', subCategory: 'Software Works', pdfPage: 'Page 4', image: '/assets/projects/kdisc.jpg' },
  { id: 'sw-yip', title: 'Y I P', category: 'Software', subCategory: 'Software Works', pdfPage: 'Page 4', image: '/assets/projects/yip-kdisc.jpg' },
  { id: 'sw-red-cross', title: 'Red Cross Society', category: 'Software', subCategory: 'Software Works', pdfPage: 'Page 4', image: '/assets/projects/red-cross-society.jpg' },
  { id: 'sw-alsagr', title: 'AlSagr Insurance', category: 'Software', subCategory: 'Software Works', pdfPage: 'Page 4', image: '/assets/projects/alsagr-insurance.jpg' },
  { id: 'sw-edge-opticals', title: 'EDGE Opticals', category: 'Software', subCategory: 'Software Works', pdfPage: 'Page 4', image: '/assets/projects/edge-opticals.jpg' },
  { id: 'sw-stowen', title: 'Stowen', category: 'Software', subCategory: 'Software Works', pdfPage: 'Page 4', image: '/assets/projects/stowen.jpg' },
  { id: 'sw-accoy', title: 'ACCOY', category: 'Software', subCategory: 'Software Works', pdfPage: 'Page 4', image: '/assets/projects/accoy.jpg' },
  { id: 'sw-buddy-star', title: 'Buddy Star', category: 'Software', subCategory: 'Software Works', pdfPage: 'Page 4', image: '/assets/projects/buddyuae.jpg' },
  { id: 'sw-hrms', title: 'HR Management System', category: 'Software', subCategory: 'Software Works', pdfPage: 'Page 4', image: '/assets/projects/hr-mentor.jpg' },

  // Website Works
  { id: 'web-ecommerce-1', title: 'Ecommerce Website', category: 'Websites', subCategory: 'Website Works · ACEKO', pdfPage: 'Page 5', image: '/assets/projects/aceko-ecommerce.jpg' },
  { id: 'web-ecommerce-2', title: 'Ecommerce', category: 'Websites', subCategory: 'Website Works · HALASTARZ', pdfPage: 'Page 5', image: '/assets/projects/halastarz-ecommerce.jpg' },
  { id: 'web-blockchain-site', title: 'Blockchain Website', category: 'Web Applications', subCategory: 'Website Works · D4U R&I Labs', pdfPage: 'Page 5', image: '/assets/projects/d4u-blockchain.jpg' },
  { id: 'web-construction', title: 'Construction Company', category: 'Websites', subCategory: 'Website Works · ABC', pdfPage: 'Page 5', image: '/assets/projects/attitude-construction.jpg' },
];
