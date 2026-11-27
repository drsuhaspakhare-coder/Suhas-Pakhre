export interface NavItem {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
}

export interface CareerStat {
  id: number;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  icon:
    | 'Briefcase'
    | 'GraduationCap'
    | 'FileText'
    | 'Lightbulb'
    | 'BookOpen'
    | 'Globe'
    | 'Users'
    | 'UserCheck'
    | 'Mic'
    | 'IndianRupee'
    | 'Building2'
    | 'Compass'
    | 'ShieldCheck'
    | 'Award';
}

export interface AboutDetail {
  num: string;
  title: string;
  text: string;
}

export interface Qualification {
  year: string;
  degree: string;
  field: string;
  university: string;
}

export interface ResearchPublication {
  id: string;
  title: string;
  category: string;
  url?: string;
}

export interface ResearchInterest {
  id: string;
  title: string;
}

export interface InternationalExposure {
  year: string;
  location: string;
  event: string;
  grant: string;
}

export interface LeadershipRole {
  title: string;
  subtitle: string;
  highlight?: boolean;
}

export interface TeachingArea {
  name: string;
  primary: boolean;
}

export interface AwardItem {
  id: number;
  year: string;
  title: string;
  issuer: string;
  imageSlot: string;
  imageSrc: string;
}

export interface ActivityHighlight {
  title: string;
  description: string;
  tag: string;
  imageSlot: string;
  imageSrc: string;
}

export interface NewsCoverageItem {
  id: number;
  slotKey: string;
  src: string;
  date: string;
  publication: string;
  title: string;
  summary: string;
  type: 'Media Coverage' | 'Authored Article' | 'Campus Update';
}

export interface GalleryPhoto {
  id: number;
  slotKey: string;
  src: string;
  title: string;
  category:
    | 'Campus & Leadership'
    | 'Academic Events'
    | 'Felicitations & Outreach'
    | 'Awards & Certificates'
    | 'Media & Press';
}

export const PROFILE = {
  name: 'Dr. Suhas Babasaheb Pakhare',
  shortName: 'Dr. Suhas B. Pakhare',
  roleBadge: 'Director / Academic Leader',
  designationLine: 'Associate Professor | Researcher | Author | Academic Leader',
  pillarsLine: 'Academic Excellence • Research Innovation • Management Education',
  institution: "Navsahyadri Education Society's Group of Institutions, Pune",
  institutionShort: 'Navsahyadri Group of Institutions',
  location: 'Pune, Maharashtra, India',
  quote:
    'Education, research and innovation are the foundations of meaningful institutional and societal development.',
  overviewBio:
    'An accomplished academician, researcher and management educator with 16+ years of professional experience and 14+ years of postgraduate teaching.',
  specialisation:
    'Marketing Management (MBA). Also taught across the HRM stream and economics; one year of industry experience at Prism IT, Pune (2008).',
  contact: {
    email: 'suhaspakhare3@gmail.com',
    phone: '',
    address: "Navsahyadri Education Society's Group of Institutions, Pune, Maharashtra, India",
    linkedin: '',
    youtube: '',
    twitter: '',
    instagram: 'https://www.instagram.com/pakhare_suhas?lqvp=MXFybTJ2Z3dkZnVvcg==',
  },
};

export const NAV_LINKS: NavItem[] = [
  {
    label: 'About',
    href: '#about',
    dropdown: [
      { label: 'About Me', href: '#about' },
      { label: 'Career Highlights', href: '#highlights' },
      { label: 'Academic Qualifications', href: '#qualifications' },
    ],
  },
  {
    label: 'Research',
    href: '#research',
    dropdown: [
      { label: 'Research Interests', href: '#research' },
      { label: 'International Exposure', href: '#international-exposure' },
      { label: 'Research Publications', href: '#publications' },
    ],
  },
  {
    label: 'Leadership',
    href: '#leadership',
    dropdown: [
      { label: 'Academic Leadership', href: '#leadership' },
      { label: 'Teaching Experience', href: '#teaching' },
      { label: 'Awards & Recognition', href: '#achievements' },
    ],
  },
  {
    label: 'Gallery & Media',
    href: '#gallery',
    dropdown: [
      { label: 'Institutional Activities', href: '#activities' },
      { label: 'Photo Gallery', href: '#gallery' },
      { label: 'Media & Contributed Articles', href: '#media' },
    ],
  },
  { label: 'Contact', href: '#contact' },
];

export const CAREER_STATS: CareerStat[] = [
  {
    id: 1,
    value: 16,
    suffix: '+',
    label: 'Years Professional Experience',
    icon: 'Briefcase',
  },
  {
    id: 2,
    value: 14,
    suffix: '+',
    label: 'Years PG Teaching',
    icon: 'GraduationCap',
  },
  {
    id: 3,
    value: 33,
    suffix: '',
    label: 'Books (Authored / Edited)',
    icon: 'BookOpen',
  },
  {
    id: 4,
    value: 25,
    suffix: '',
    label: 'Research Papers (National & International)',
    icon: 'FileText',
  },
  {
    id: 5,
    value: 3,
    suffix: '',
    label: 'Patents (Granted / Published)',
    icon: 'Lightbulb',
  },
  {
    id: 6,
    value: 20,
    suffix: '',
    label: 'Conferences (8 State, 8 National, 4 International)',
    icon: 'Globe',
  },
];

export const IMPACT_STATS: CareerStat[] = [
  {
    id: 7,
    value: 5000,
    suffix: '+',
    label: 'Students Guided & Mentored',
    icon: 'Users',
  },
  {
    id: 8,
    value: 1000,
    suffix: '+',
    label: 'Students Placed',
    icon: 'UserCheck',
  },
  {
    id: 9,
    value: 500,
    suffix: '+',
    label: 'Expert Talks Delivered',
    icon: 'Mic',
  },
  {
    id: 10,
    value: 10,
    prefix: '₹',
    suffix: ' Lakhs',
    label: 'Funds Raised (Up to)',
    icon: 'IndianRupee',
  },
  {
    id: 11,
    value: 5,
    suffix: '',
    label: 'Consultancy Projects',
    icon: 'Building2',
  },
  {
    id: 12,
    value: 15,
    suffix: '',
    label: 'Countries Visited',
    icon: 'Compass',
  },
  {
    id: 13,
    value: 15,
    suffix: '',
    label: 'Executive & Management Committees Headed',
    icon: 'ShieldCheck',
  },
  {
    id: 14,
    value: 20,
    suffix: '',
    label: 'Memberships of Professional Bodies',
    icon: 'Award',
  },
];

export const ABOUT_DETAILS: AboutDetail[] = [
  {
    num: '01',
    title: 'Education',
    text: 'B.E. in Information Technology (2006) from College of Engineering, Pune (COEP) and MBA in Marketing Management (2008) from Savitribai Phule Pune University; Ph.D. in Commerce and Management (2020) from Sabarmati University.',
  },
  {
    num: '02',
    title: 'Research & Doctoral Guidance',
    text: 'Recognised Ph.D. Guide of Savitribai Phule Pune University (SPPU). Research covers marketing, HRM, strategy, entrepreneurship, corporate restructuring, IT, AI, and e-commerce.',
  },
  {
    num: '03',
    title: 'Mentoring, Talks & Consultancy',
    text: 'Guided 5,000+ students, facilitated 1,000+ placements, delivered 500+ expert talks, raised up to ₹10 Lakhs in institutional funds, led 5 consultancy projects, and visited 15 countries.',
  },
  {
    num: '04',
    title: 'Leadership & Governance',
    text: 'Director and Dean – Administration for 5+ years, headed 15 executive & management committees, and holds 20 memberships across academic and professional bodies.',
  },
];

export const QUALIFICATIONS: Qualification[] = [
  {
    year: '2006',
    degree: 'B.E.',
    field: 'Information Technology',
    university: 'College of Engineering, Pune (COEP) · Savitribai Phule Pune University',
  },
  {
    year: '2008',
    degree: 'MBA',
    field: 'Marketing Management',
    university: 'Savitribai Phule Pune University',
  },
  {
    year: '2020',
    degree: 'Ph.D.',
    field: 'Commerce and Management',
    university: 'Sabarmati University',
  },
];

export const RESEARCH_PUBLICATIONS: ResearchPublication[] = [
  {
    id: '01',
    title:
      'Role of Corporate Restructuring in the Process of Value Creation for the Manufacturing Industry',
    category: 'Corporate Restructuring',
  },
  {
    id: '02',
    title: 'Real Option Analysis in Mergers & Acquisitions in the Indian Context',
    category: 'Mergers & Acquisitions',
  },
  {
    id: '03',
    title:
      'Acceleration of New Generation Information Technologies for Developing the Smart City',
    category: 'Digital Transformation & IT',
  },
  {
    id: '04',
    title:
      'Technical Expertise for Automatic Milking to Make Dairy Farming More Productive: An Analytical Study',
    category: 'Technology & Management',
  },
  {
    id: '05',
    title: 'A Study of Dynamic Working Conditions at Higher Education Institutes in India',
    category: 'Higher Education',
  },
  {
    id: '06',
    title: 'Women Entrepreneurs in India: Present Scenario',
    category: 'Entrepreneurship',
  },
  {
    id: '07',
    title: 'A Study of Retail Trade with Reference to Grocery Trade in Maharashtra State',
    category: 'Retail Management',
  },
  {
    id: '08',
    title: 'Perspective Analysis for Demand-Supply Made Through E-Shopping Stores',
    category: 'E-Commerce',
  },
  {
    id: '09',
    title: 'A Study on Trends of the Beverage Market in Ahmednagar',
    category: 'Marketing Management',
  },
  {
    id: '10',
    title: 'The Role of Employer Branding in Shaping the Future Workplace',
    category: 'Human Resource Management',
  },
];

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  { id: '01', title: 'Marketing Management and Consumer Behaviour' },
  { id: '02', title: 'Corporate Restructuring and Business Valuation' },
  { id: '03', title: 'Mergers and Acquisitions' },
  { id: '04', title: 'Entrepreneurship and Women Entrepreneurship' },
  { id: '05', title: 'Digital Transformation and Artificial Intelligence' },
  { id: '06', title: 'E-Commerce and Retail Management' },
  { id: '07', title: 'Human Resource Management' },
  { id: '08', title: 'Higher Education and Institutional Development' },
];

export const INTERNATIONAL_EXPOSURE: InternationalExposure[] = [
  {
    year: '2013',
    location: 'Hua Hin, Thailand',
    event:
      'International Conference on Organizational Innovation (ICOI), 2–4 July 2013. Research paper presented.',
    grant: 'SPPU Young Teacher Travel Grant Scheme',
  },
  {
    year: '2018',
    location: 'Venice, Italy',
    event:
      '41st International Academic Conference, September 2018. Research paper presented.',
    grant: 'SPPU Young Teacher Travel Grant Scheme',
  },
];

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    title: 'Director',
    subtitle: "for more than five years · Navsahyadri Group of Institutions, Pune",
    highlight: true,
  },
  {
    title: 'Dean – Administration',
    subtitle: 'for more than five years · Institutional Governance & Operations',
    highlight: true,
  },
  {
    title: 'Recognised Ph.D. Guide',
    subtitle: 'Savitribai Phule Pune University (SPPU) · Doctoral Research Supervision',
    highlight: true,
  },
  {
    title: '15 Executive & Management Committees Headed',
    subtitle: 'Institutional Governance, Strategy & Academic Boards',
  },
  {
    title: '20 Professional Body Memberships',
    subtitle: 'Academic, Management & Industry Associations',
  },
  {
    title: 'National Conference Convener',
    subtitle: 'Sponsored by Pune University',
  },
  {
    title: 'Admission Cell Head',
    subtitle: 'Institutional Admissions Leadership · 1,000+ Student Placements Supported',
  },
  {
    title: 'Student Welfare Officer',
    subtitle: 'Student Governance & Institutional Support · 5,000+ Students Mentored',
  },
  {
    title: 'State Conference Coordinator',
    subtitle: 'Sponsored by Pune University',
  },
  {
    title: 'University Paper Setter & Examiner',
    subtitle: 'Postgraduate Curriculum & Evaluation',
  },
  {
    title: 'University Examination Officer',
    subtitle: 'Academic Assessment & Examination Administration',
  },
  {
    title: 'Chairman / Member, University Squad Duties',
    subtitle: 'Examination Integrity & Vigilance',
  },
];

export const TEACHING_AREAS: TeachingArea[] = [
  { name: 'Marketing Management', primary: true },
  { name: 'Principles of Management', primary: true },
  { name: 'Human Resource Management', primary: false },
  { name: 'Economics', primary: false },
  { name: 'Business Communication', primary: false },
  { name: 'Business Analytics', primary: false },
  { name: 'Organizational Behaviour', primary: false },
  { name: 'IT for Business', primary: false },
];

export const AWARDS: AwardItem[] = [
  {
    id: 1,
    year: '2023',
    title: 'Bharatiya Gaurav Samman 2023',
    issuer: 'The Fair Vision Foundation',
    imageSlot: 'award-3',
    imageSrc: '/images/award-3.webp',
  },
  {
    id: 2,
    year: '2025',
    title: 'Guru Nanak Dev Ji Divya Prerna Puruskar 2025',
    issuer: 'Certificate of Honour',
    imageSlot: 'award-1',
    imageSrc: '/images/award-1.webp',
  },
  {
    id: 3,
    year: '2025',
    title: 'Dr. B. R. Ambedkar Bharat Samata Puraskaar 2025',
    issuer: 'Indian Constitutional Equality Foundation',
    imageSlot: 'award-4',
    imageSrc: '/images/award-4.webp',
  },
  {
    id: 4,
    year: '2021',
    title: 'Rajyastariya Gunvant Shikshak Gurugaurav Shikshakratna Puraskar 2021',
    issuer: 'MVLA Trust',
    imageSlot: 'award-2',
    imageSrc: '/images/award-2.webp',
  },
];

export const LATEST_ACTIVITIES = [
  {
    badge: '2026',
    title: 'Navsahyadri Publication Launch & 250 International Students Meet',
    category: 'Media Coverage',
  },
  {
    badge: '2025',
    title: 'Dr. B. R. Ambedkar Bharat Samata Puraskaar & Divya Prerna Puruskar',
    category: 'Awards & Recognition',
  },
  {
    badge: '2025',
    title: 'Ph.D. Research Centre Recognition & Best Employee Award',
    category: 'Institutional Milestone',
  },
];

export const ACTIVITIES_HIGHLIGHTS: ActivityHighlight[] = [
  {
    title: 'Academic Events, Conferences & Seminars',
    description:
      'Served as National Conference Convener and State Conference Coordinator sponsored by Pune University, alongside 20 state, national, and international conferences and workshops.',
    tag: 'Conferences & Seminars',
    imageSlot: 'gallery-14',
    imageSrc: '/images/gallery-14.webp',
  },
  {
    title: 'Guest Felicitations & Institutional Programmes',
    description:
      "Hosted distinguished academicians, industry leaders, and NAAC Peer Team dignitaries at Navsahyadri Group of Institutions across MBA, MCA, BBA, and BCA programmes.",
    tag: 'Guest Felicitations',
    imageSlot: 'gallery-04',
    imageSrc: '/images/gallery-04.webp',
  },
  {
    title: 'Community Outreach & Social Contribution',
    description:
      'Active engagement in community welfare programmes, orphanage outreach drives, self-defense workshops, and student leadership development.',
    tag: 'Community Outreach',
    imageSlot: 'gallery-21',
    imageSrc: '/images/gallery-21.webp',
  },
];

export const NEWS_COVERAGE: NewsCoverageItem[] = [
  {
    id: 1,
    slotKey: 'news-mba-article',
    src: '/images/news-mba-article.webp',
    date: 'Authored Article',
    publication: 'Management Feature',
    title: 'MBA: Modern Era Need (एमबीए : आधुनिक काळाची गरज)',
    summary:
      'Authored by Dr. Suhas Babasaheb Pakhare covering business skills, MBA specializations, AI & analytics, and career pathways.',
    type: 'Authored Article',
  },
  {
    id: 2,
    slotKey: 'news-suke-article',
    src: '/images/news-suke-article.webp',
    date: 'Edited Feature',
    publication: 'Institutional Tribute',
    title: 'Shikshanatun Bhavishyanirmiti, Janasevetun Samajunnati',
    summary:
      'Special feature edited by Dr. Suhas Pakhare highlighting education, cooperative leadership, and rural transformation.',
    type: 'Authored Article',
  },
  {
    id: 3,
    slotKey: 'news-phd-centre',
    src: '/images/news-phd-centre.webp',
    date: 'Academic Milestone',
    publication: 'Regional Press',
    title: 'Ph.D. Research Centre Recognition at Navsahyadri',
    summary:
      'SPPU approval for Management & Computer Applications Ph.D. Research Centre creating new opportunities for rural scholars.',
    type: 'Campus Update',
  },
  {
    id: 4,
    slotKey: 'news-publication',
    src: '/images/news-publication.webp',
    date: '17 Sep 2026',
    publication: 'Dainik Vishwajagat',
    title: 'Launch of Navsahyadri Publication (15 Academic Books)',
    summary:
      'Inaugural release of 15 academic textbooks authored by Navsahyadri faculty to support NEP-aligned student learning.',
    type: 'Media Coverage',
  },
  {
    id: 5,
    slotKey: 'news-intl-students',
    src: '/images/news-intl-students.webp',
    date: '28 Sep 2026',
    publication: 'Dainik Vishwajagat',
    title: '250 International Students from 47 Countries Meet',
    summary:
      'Cultural and academic gathering celebrating global diversity and Vasudhaiva Kutumbakam at the Navsahyadri campus.',
    type: 'Campus Update',
  },
  {
    id: 6,
    slotKey: 'news-aavishkar',
    src: '/images/news-aavishkar.webp',
    date: '21 Nov 2026',
    publication: 'Dainik Vishwajagat',
    title: 'Aavishkar Inter-University Research Competition Success',
    summary:
      'Gold and silver medal honours for Navsahyadri researchers congratulated by Director Dr. Suhas Pakhare.',
    type: 'Media Coverage',
  },
  {
    id: 7,
    slotKey: 'news-best-employee',
    src: '/images/news-best-employee.webp',
    date: '29 Jan 2025',
    publication: 'Akshar Varta',
    title: 'Best Employee Award 2024–25 Conferred on Dr. Suhas Pakhare',
    summary:
      'Honoured on Republic Day for exemplary academic administration and institutional leadership at Navsahyadri.',
    type: 'Media Coverage',
  },
  {
    id: 8,
    slotKey: 'news-best-teacher',
    src: '/images/news-best-teacher.webp',
    date: '18 Aug 2026',
    publication: 'Dainik Vishwajagat',
    title: 'Independence Day Best Teacher Award Ceremony',
    summary:
      'Recognising meritorious faculty members for teaching excellence, research output, and institutional dedication.',
    type: 'Media Coverage',
  },
  {
    id: 9,
    slotKey: 'news-chanakya',
    src: '/images/news-chanakya.webp',
    date: '21 Sep 2026',
    publication: 'Dainik Vishwajagat',
    title: 'Lessons on Successful Life from Chanakya Niti',
    summary:
      'Special lecture session with SPPU Dean Dr. Dhananjay Mandlik guiding students on leadership and ethics.',
    type: 'Campus Update',
  },
  {
    id: 10,
    slotKey: 'news-pharmacy',
    src: '/images/news-pharmacy.webp',
    date: '16 Oct 2026',
    publication: 'Dainik Vishwajagat',
    title: 'World Pharmacist Day & National Pharmacy Week 2026',
    summary:
      'Institutional health awareness competitions and academic symposiums presided over with faculty leaders.',
    type: 'Campus Update',
  },
  {
    id: 11,
    slotKey: 'news-journalist-union',
    src: '/images/news-journalist-union.webp',
    date: '22 Feb 2026',
    publication: 'Dainik Vishwajagat',
    title: 'Felicitation of Maharashtra Patrakar Sangh Pune District President',
    summary:
      'Civic and press leadership felicitation hosted at Navsahyadri Group of Institutions in Pune.',
    type: 'Media Coverage',
  },
  {
    id: 12,
    slotKey: 'news-makarand',
    src: '/images/news-makarand.webp',
    date: '27 Feb 2025',
    publication: 'Akshar Varta',
    title: 'Annual Social Gathering with Actor Makarand Anaspure',
    summary:
      'Empowering message on student self-reliance delivered during Navsahyadri Annual Gathering.',
    type: 'Campus Update',
  },
  {
    id: 13,
    slotKey: 'news-felicitation-apr',
    src: '/images/news-felicitation-apr.webp',
    date: '21 Apr 2025',
    publication: 'Akshar Varta',
    title: 'Multifaceted Academic Leader Dr. Suhas Babasaheb Pakhare Felicitation',
    summary:
      'Feature article highlighting Dr. Pakhare’s journey across IT engineering, MBA teaching, research, and institutional leadership.',
    type: 'Media Coverage',
  },
  {
    id: 14,
    slotKey: 'news-self-defense',
    src: '/images/news-self-defense.webp',
    date: '12 Mar 2025',
    publication: 'Akshar Varta',
    title: "Women's Day Self-Defense Workshop at Navsahyadri Campus",
    summary:
      'Practical self-defense demonstration led by Shiv Chhatrapati Awardee wrestler Anjali Devkar with Programme Head Dr. Suhas Pakhare.',
    type: 'Campus Update',
  },
  {
    id: 15,
    slotKey: 'news-sakal-yin',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_8.04.31_PM_2b51f4a5.webp',
    date: '30 Oct 2026',
    publication: 'Sakal (Pune Today)',
    title: "YIN 12th Anniversary 'Youth Next Gen' Special Edition Release",
    summary:
      "Featured alongside SPPU Pro-Vice Chancellor Dr. Parag Kalkar and academic leaders at Bharati Vidyapeeth's College of Engineering for Women, Katraj, Pune.",
    type: 'Media Coverage',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    slotKey: 'director-hero',
    src: '/images/director-hero.webp',
    title: "Director's Office Portrait — Dr. Suhas Babasaheb Pakhare",
    category: 'Campus & Leadership',
  },
  {
    id: 2,
    slotKey: 'about-p2',
    src: '/images/about-p2.webp',
    title: 'With MBA Postgraduate Students on Campus',
    category: 'Campus & Leadership',
  },
  {
    id: 4,
    slotKey: 'gallery-04',
    src: '/images/gallery-04.webp',
    title: 'Welcoming Guests in the Navsahyadri Director Office',
    category: 'Campus & Leadership',
  },
  {
    id: 5,
    slotKey: 'gallery-05',
    src: '/images/gallery-05.webp',
    title: 'Certificate Presentation in Executive Boardroom',
    category: 'Campus & Leadership',
  },
  {
    id: 6,
    slotKey: 'gallery-06',
    src: '/images/gallery-06.webp',
    title: 'Institutional Leadership Meeting & Shawl Felicitation',
    category: 'Campus & Leadership',
  },
  {
    id: 7,
    slotKey: 'gallery-07',
    src: '/images/gallery-07.webp',
    title: 'Warm Hospitality & Sapling Presentation in Office',
    category: 'Campus & Leadership',
  },
  {
    id: 8,
    slotKey: 'gallery-08',
    src: '/images/gallery-08.webp',
    title: 'Honouring Distinguished Patron with Ceremonial Shawl',
    category: 'Campus & Leadership',
  },
  {
    id: 9,
    slotKey: 'intl-exposure',
    src: '/images/intl-exposure.webp',
    title: 'Academic Interaction with International Students',
    category: 'Academic Events',
  },
  {
    id: 10,
    slotKey: 'gallery-naac',
    src: '/images/gallery-naac.webp',
    title: 'NAAC Peer Team Cultural Program Felicitation',
    category: 'Academic Events',
  },
  {
    id: 11,
    slotKey: 'gallery-09',
    src: '/images/gallery-09.webp',
    title: 'Induction Programme Memento Felicitation',
    category: 'Felicitations & Outreach',
  },
  {
    id: 12,
    slotKey: 'gallery-10',
    src: '/images/gallery-10.webp',
    title: 'Traditional Lamp Lighting Inauguration Ceremony',
    category: 'Academic Events',
  },
  {
    id: 13,
    slotKey: 'gallery-11',
    src: '/images/gallery-11.webp',
    title: 'Stage Felicitation Honouring Guest of Honour',
    category: 'Felicitations & Outreach',
  },
  {
    id: 14,
    slotKey: 'gallery-12',
    src: '/images/gallery-12.webp',
    title: 'Office Felicitation Ceremony with Colleagues',
    category: 'Felicitations & Outreach',
  },
  {
    id: 15,
    slotKey: 'gallery-13',
    src: '/images/gallery-13.webp',
    title: 'Floral Welcome of Visiting Academic Guest',
    category: 'Felicitations & Outreach',
  },
  {
    id: 16,
    slotKey: 'gallery-14',
    src: '/images/gallery-14.webp',
    title: 'MBA / MCA / BBA / BCA Dais Felicitation',
    category: 'Academic Events',
  },
  {
    id: 17,
    slotKey: 'gallery-15',
    src: '/images/gallery-15.webp',
    title: 'MBA, MCA, BBA, BCA & BCS Department Faculty Group',
    category: 'Academic Events',
  },
  {
    id: 18,
    slotKey: 'gallery-16',
    src: '/images/gallery-16.webp',
    title: 'Annual Institutional Cultural & Academic Stage Honour',
    category: 'Academic Events',
  },
  {
    id: 19,
    slotKey: 'gallery-17',
    src: '/images/gallery-17.webp',
    title: 'Dignitary Bouquet Felicitation on Conference Dais',
    category: 'Academic Events',
  },
  {
    id: 20,
    slotKey: 'gallery-18',
    src: '/images/gallery-18.webp',
    title: 'Conversing with Keynote Speaker at Auditorium',
    category: 'Academic Events',
  },
  {
    id: 21,
    slotKey: 'gallery-19',
    src: '/images/gallery-19.webp',
    title: 'Programme Briefing & Schedule Review on Dais',
    category: 'Academic Events',
  },
  {
    id: 22,
    slotKey: 'gallery-20',
    src: '/images/gallery-20.webp',
    title: 'Campus Batch Photograph at Navsahyadri Group of Institutions',
    category: 'Campus & Leadership',
  },
  {
    id: 23,
    slotKey: 'gallery-21',
    src: '/images/gallery-21.webp',
    title: 'Social Outreach & Ashram Community Welfare Drive',
    category: 'Felicitations & Outreach',
  },
  {
    id: 24,
    slotKey: 'gallery-22',
    src: '/images/gallery-22.webp',
    title: 'Students & Faculty Gathering on Campus Lawn',
    category: 'Campus & Leadership',
  },
  {
    id: 25,
    slotKey: 'gallery-23',
    src: '/images/gallery-23.webp',
    title: 'MBA Students & Community Outreach Ceremony',
    category: 'Felicitations & Outreach',
  },
  {
    id: 26,
    slotKey: 'gallery-24',
    src: '/images/gallery-24.webp',
    title: 'Outdoor Campus Event Welcome with Colleagues',
    category: 'Academic Events',
  },
  {
    id: 27,
    slotKey: 'gallery-25',
    src: '/images/gallery-25.webp',
    title: 'Networking with Academic Leaders & Peers',
    category: 'Felicitations & Outreach',
  },
  {
    id: 28,
    slotKey: 'gallery-26',
    src: '/images/gallery-26.webp',
    title: 'Executive Interaction with Visiting Dignitaries',
    category: 'Felicitations & Outreach',
  },
  {
    id: 29,
    slotKey: 'gallery-27',
    src: '/images/gallery-27.webp',
    title: 'Faculty & Academic Colleagues Gathering',
    category: 'Felicitations & Outreach',
  },
  {
    id: 30,
    slotKey: 'gallery-28',
    src: '/images/gallery-28.webp',
    title: 'With Institutional Patrons & Educators',
    category: 'Felicitations & Outreach',
  },
  {
    id: 31,
    slotKey: 'gallery-29',
    src: '/images/gallery-29.webp',
    title: 'Colleagues & Leadership Meet in Pune',
    category: 'Felicitations & Outreach',
  },
  {
    id: 32,
    slotKey: 'gallery-30',
    src: '/images/gallery-30.webp',
    title: 'With Distinguished Educator & Guest',
    category: 'Felicitations & Outreach',
  },
  {
    id: 33,
    slotKey: 'gallery-31',
    src: '/images/gallery-31.webp',
    title: 'On-Campus Leadership Interaction',
    category: 'Felicitations & Outreach',
  },
  {
    id: 34,
    slotKey: 'gallery-32',
    src: '/images/gallery-32.webp',
    title: 'Traditional Pheta Ceremony with Well-Wishers',
    category: 'Felicitations & Outreach',
  },
  {
    id: 35,
    slotKey: 'award-3',
    src: '/images/award-3.webp',
    title: 'Bharatiya Gaurav Samman 2023 Certificate',
    category: 'Awards & Certificates',
  },
  {
    id: 36,
    slotKey: 'award-1',
    src: '/images/award-1.webp',
    title: 'Guru Nanak Dev Ji Divya Prerna Puruskar 2025 Certificate',
    category: 'Awards & Certificates',
  },
  {
    id: 37,
    slotKey: 'award-4',
    src: '/images/award-4.webp',
    title: 'Dr. B. R. Ambedkar Bharat Samata Puraskaar 2025 Certificate',
    category: 'Awards & Certificates',
  },
  {
    id: 38,
    slotKey: 'award-2',
    src: '/images/award-2.webp',
    title: 'Rajyastariya Gunvant Shikshak Gurugaurav Shikshakratna Puraskar 2021',
    category: 'Awards & Certificates',
  },
  {
    id: 39,
    slotKey: 'gallery-campus-cohort',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_7.34.49_AM_f194f445.webp',
    title: 'Postgraduate Cohort & Faculty at Navsahyadri Group of Institutions',
    category: 'Campus & Leadership',
  },
  {
    id: 40,
    slotKey: 'gallery-campus-walk',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_7.34.48_AM_dc49d20a.webp',
    title: 'Dr. Suhas Pakhare with Dignitaries & Students at Annual Campus Event',
    category: 'Academic Events',
  },
  {
    id: 41,
    slotKey: 'gallery-campus-orientation',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_7.34.50_AM_fb7a6911.webp',
    title: 'Student & Faculty Orientation Assembly at Navsahyadri Main Building',
    category: 'Campus & Leadership',
  },
  {
    id: 42,
    slotKey: 'gallery-sakal-yin-stage',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_8.04.32_PM_e3b282c9.webp',
    title: "Sakal YIN 12th Anniversary 'Youth Next Gen' Launch at Bharati Vidyapeeth Pune",
    category: 'Academic Events',
  },
  {
    id: 43,
    slotKey: 'news-sakal-yin',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_8.04.31_PM_2b51f4a5.webp',
    title: "Sakal Press Feature — YIN 'Youth Next Gen' Special Edition (Pune)",
    category: 'Media & Press',
  },
];
