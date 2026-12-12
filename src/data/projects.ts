export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  links: { label: 'Source' | 'Website'; href: string }[];
}

export const links = {
  linkedin: 'https://www.linkedin.com/in/rasy-ky',
  github: 'https://github.com/RasyKy',
  email: 'mailto:kyrasy547@gmail.com',
};

export const projects: Project[] = [
  {
    slug: 'student-opportunity-finder',
    title: 'Student Opportunity Finder',
    description: 'Collects student opportunities from Telegram, filtered and translated to Khmer by AI.',
    tags: ['Next.js', 'React Native', 'Supabase', 'Python', 'Gemini API'],
    links: [{ label: 'Source', href: 'https://github.com/RasyKy/Student-Opportunity-Finder' }],
  },
  {
    slug: 'khbnb',
    title: 'KHbnb',
    description: 'Airbnb-style booking site with Stripe payments, subscriptions and map search.',
    tags: ['Next.js', 'Stripe', 'Google Maps'],
    links: [{ label: 'Source', href: 'https://github.com/sinawatra/KHbnb' }],
  },
  {
    slug: 'songsai',
    title: 'SongSai',
    description: 'Practise spotting Cambodian scams in simulated Telegram and Messenger chats.',
    tags: ['Next.js', 'TypeScript', 'LLM API'],
    links: [{ label: 'Source', href: 'https://github.com/RasyKy/songsai' }],
  },
  {
    slug: 'verify',
    title: 'Verify',
    description: 'Issue certificates on the blockchain and verify them in under a minute.',
    tags: ['Nuxt.js', 'Polygon'],
    links: [
      { label: 'Website', href: 'https://verify-delta-ten.vercel.app/' },
      { label: 'Source', href: 'https://github.com/RasyKy/verify' },
    ],
  },
  {
    slug: 'soc-lab',
    title: 'SOC Lab',
    description: 'Home SOC lab that collects endpoint logs, detects attacks and automates response.',
    tags: ['Wazuh', 'Sysmon', 'Shuffle', 'MITRE ATT&CK'],
    links: [{ label: 'Source', href: 'https://github.com/RasyKy/SOC-Lab' }],
  },
  {
    slug: 'csa-ops',
    title: 'CSA-OPS',
    description: 'Security operations platform that detects, triages with AI and responds to alerts.',
    tags: ['TypeScript', 'LLM API'],
    links: [{ label: 'Source', href: 'https://github.com/RasyKy/csa-ops' }],
  },
];

export interface Certificate {
  title: string;
  issuer: string;
  url?: string;
  date?: string;
  status?: string;
  verify?: string;
  file?: string;
  logo?: string;
}

export const certificates: Certificate[] = [
  {
    title: 'Blue Team Level 1 (BTL1)',
    url: 'https://www.centri.org/certifications/blue-team-level-1',
    issuer: 'Centri',
    status: 'In progress',
    logo: '/certs/centri.webp',
  },
  {
    title: 'CompTIA Security+',
    url: 'https://www.comptia.org/en-us/blog/what-is-comptia-security-certification/',
    issuer: 'CompTIA',
    date: 'Feb 2026',
    logo: '/certs/comptia.webp',
    verify: 'https://www.credly.com/badges/a09bf918-cbb0-47ad-a87b-139e9343579c/linked_in_profile',
    file: '/certs/pdf/comptia-security-plus.pdf',
  },
  {
    title: 'Blue Team Junior Analyst (BTJA)',
    url: 'https://www.centri.org/courses/blue-team-junior-analyst-pathway-bundle',
    issuer: 'Centri',
    date: 'Oct 2026',
    file: '/certs/pdf/centri-btja.pdf',
    logo: '/certs/centri.webp',
  },
  {
    title: 'Google IT Support Professional Certificate',
    url: 'https://www.coursera.org/professional-certificates/google-it-support',
    issuer: 'Google on Coursera',
    date: 'Jul 2026',
    logo: '/certs/google.webp',
    verify: 'https://www.credly.com/badges/32ba9ffb-8a19-4a6b-8f44-ad6ae24f4d4a/linked_in_profile',
    file: '/certs/pdf/google-it-support.pdf',
  },
  {
    title: 'CCNA: Introduction to Networks',
    url: 'https://www.netacad.com/courses/ccna-introduction-networks',
    issuer: 'Cisco',
    date: 'Sep 2026',
    logo: '/certs/cisco.webp',
    verify: 'https://www.credly.com/badges/94446cef-b7c8-4bc6-8f3b-cabb836269e9/linked_in_profile',
  },
];

export interface EducationItem {
  school: string;
  degree: string;
  date: string;
  note?: string;
  logo?: string;
  url?: string;
  links?: { label: string; href: string }[];
  status?: string;
}

export const education: EducationItem[] = [
  {
    school: 'Kirirom Institute of Technology',
    degree: "Bachelor's Degree in Software Engineering",
    date: 'Feb 2024 - Present',
    logo: '/kit-logo.webp',
    url: 'https://www.facebook.com/KITinstitute',
    links: [{ label: '4th Year Capstone Project', href: 'https://github.com/RasyKy/kit-school-management' }],
    status: 'In progress',
  },
];

export interface DetailImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
}

export interface ActivityDetail {
  heading: string;
  meta: string;
  location?: string;
  body: string[];
  images?: DetailImage[];
  groups?: { label: string; images: DetailImage[] }[];
}

// Icons from Lucide (https://lucide.dev, ISC licence). Inner SVG markup, drawn on a 24x24 grid.
export type ActivityIcon = 'satellite' | 'bot' | 'recycle' | 'leaf' | 'circuit-board';
export const activityIcons: Record<ActivityIcon, string> = {
  satellite: '<path d="m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"/> <path d="M16.5 7.5 19 5"/> <path d="m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"/> <path d="M9 21a6 6 0 0 0-6-6"/> <path d="M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"/>',
  bot: '<path d="M12 8V4H8"/> <rect width="16" height="12" x="4" y="8" rx="2"/> <path d="M2 14h2"/> <path d="M20 14h2"/> <path d="M15 13v2"/> <path d="M9 13v2"/>',
  recycle: '<path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.79 1.79 0 0 1-.004-1.784L7.196 9.5"/> <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.78 1.78 0 0 0 0-1.775l-1.226-2.12"/> <path d="m14 16-3 3 3 3"/> <path d="M8.293 13.596 7.196 9.5 3.1 10.598"/> <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.78 1.78 0 0 1 1.546.888l3.943 6.843"/> <path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>',
  leaf: '<path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"/> <path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"/>',
  'circuit-board': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M11 9h4a2 2 0 0 0 2-2V3"/><circle cx="9" cy="9" r="2"/><path d="M7 21v-4a2 2 0 0 1 2-2h4"/><circle cx="15" cy="15" r="2"/>',
};

export interface Activity {
  icon?: ActivityIcon;
  title: string;
  event: string;
  year: string;
  location?: string;
  points?: string[];
  file?: string;
  detail?: ActivityDetail;
}

export const activities: Activity[] = [
  {
    icon: 'satellite',
    title: 'Cambodian Representative',
    event: 'Space Science School (ASEAN program by GISTDA and the U.S. Mission to Thailand)', year: '2023',
    location: 'Chonburi, Thailand',
    detail: {
      heading: 'Space Science School 2023',
      meta: 'Apr 24\u201328, 2023',
      location: 'Space Krenovation Park, Chonburi, Thailand',
      body: [
        'Selected to represent Cambodia at a five-day ASEAN program run by GISTDA and the U.S. Mission to Thailand.',
        'Covered satellite systems and development, spacecraft operation, and Earth observation applications for disaster resilience and ecosystem sustainability.',
        "Lectures from NASA, JAXA, Airbus and KARI engineers, plus a site visit to GISTDA's ground control and satellite facilities.",
      ],
      images: [
        {
          src: '/certs/space-school.webp',
          alt: 'Certificate of Participation for Space Science School 2023 in Thailand, awarded to Rasy Ky',
          width: 1200,
          height: 849,
          label: 'Certificate',
        },
      ],
    },
  },
  {
    icon: 'bot',
    title: 'Robotics Cambodia 2023',
    event: 'STEM Education Organization for Cambodia',
    year: '2023',
    points: [
      'Competitor: Robo Genius (Senior), silver medal',
      'Coach: participants in other challenges',
    ],
    detail: {
      heading: 'Robotics Cambodia 2023',
      meta: 'Dec 16, 2023 \u00b7 Organised by STEM Education Organization for Cambodia',
      body: [
        'Competed in Robo Genius (Senior) and won the silver medal.',
        'Also coached participants in other challenges.',
      ],
      groups: [
        {
          label: 'Robo Genius',
          images: [
            {
              src: '/certs/robo-genius.webp',
              alt: 'Certificate of Participation awarded to Ky Rasy as a competitor in Robo Genius, Senior, at Robotics Cambodia 2023',
              width: 1400,
              height: 990,
            },
          ],
        },
        {
          label: 'Coach',
          images: [
            {
              src: '/certs/robo-coach.webp',
              alt: 'Certificate of Appreciation awarded to Ky Rasy as a coach to Robotics Cambodia 2023',
              width: 1400,
              height: 990,
            },
          ],
        },
      ],
    },
  },
  {
    icon: 'recycle',
    title: 'Bronze Medal (3rd place)',
    event: 'National Youth Creative Competition, STEM',
    year: '2022',
    file: '/certs/pdf/bronze-stem-2022.pdf',
    detail: {
      heading: 'National Youth Creative Competition 2022',
      meta: 'Nov 2022 \u00b7 Theme: STEM and the environment',
      body: [
        'Won the bronze medal at a national youth creative competition organised by the Youth Department of the Ministry of Education, Youth and Sport.',
        'Represented Battambang against teams from provinces across Cambodia. The theme was "STEM and the environment".',
        'Our project was a prototype smart recycling bin that aimed to sort waste into plastic, cans and other trash. I built the software and electronics: an ESP8266 with servos, a metal detector and an IR sensor that sent data to a Firebase dashboard (HTML and CSS). The 3D model of the bin is by my teammate, San Vireakboth. I also built the AIR-B Android app in [MIT App Inventor](https://appinventor.mit.edu/), a drag-and-drop tool, so no hand-written code.',
      ],
      images: [
        {
          src: '/certs/bronze-stem.webp',
          alt: 'Certificate from the Minister of Education, Youth and Sport awarding Ky Rasy the bronze medal at the 2022 national youth creative competition',
          width: 1200,
          height: 871,
          label: 'Certificate',
        },
        {
          src: '/certs/bronze-app.webp',
          alt: 'Design of the AIR-B Android app: welcome, login and sign-up screens, then a home screen with Scan QR Code, Buy Recycled Trash, Point System and Setting',
          width: 1495,
          height: 837,
          label: 'App design',
        },
      ],
    },
  },
  {
    icon: 'leaf',
    title: 'Gold Medal',
    event: 'Global Natural History Day',
    year: '2019',
    location: 'Shanghai, China',
    detail: {
      heading: 'Global Natural History Day 2019',
      meta: 'Jul 18\u201326, 2019',
      location: 'Shanghai, China',
      body: [
        'Won a gold medal at Global Natural History Day 2019, an international youth natural science competition held in Shanghai.',
        'Qualified through the Cambodia Round on June 7, 2019, with a research project titled "Alteration of Plastic Wastes".',
      ],
      groups: [
        {
          label: 'Gold medal',
          images: [
            {
              src: '/certs/gnhd-gold.webp',
              alt: 'Certificate of Merit awarded to Ky Rasy for winning the gold medal at Global Natural History Day 2019 in Shanghai, China',
              width: 1600,
              height: 1123,
            },
          ],
        },
        {
          label: 'Cambodia Round',
          images: [
            {
              src: '/certs/gnhd-round.webp',
              alt: 'Certificate of Participation awarded to Ky Rasy for the Global Natural History Day Cambodia Round, 7 June 2019',
              width: 1600,
              height: 1059,
            },
          ],
        },
      ],
    },
  },
  {
    icon: 'circuit-board',
    title: 'Participant',
    event: 'Asia Math Engineering Challenge (Best Performance, culture show)',
    year: '2019',
    location: 'Singapore',
    detail: {
      heading: 'Asia Math Engineering Challenge 2019',
      meta: 'Jul 18\u201322, 2019',
      location: 'Singapore',
      body: [
        'Took part in the Asia Math and Engineering Challenge in Singapore, organised with Youth Ambassadors and Nullspace. Competed in the engineering challenge using Arduino, my first hands-on electronics experience.',
        'My team won Best Performance at the culture show held alongside the program, and we received the Youth Ambassadors Best Performance medal.',
      ],
      images: [
        {
          src: '/certs/amec.webp',
          alt: 'Framed Asia Math Engineering Challenge participation certificate for Rasy Ky, with the Youth Ambassadors Best Performance medal',
          width: 800,
          height: 1041,
          label: 'Certificate',
        },
      ],
    },
  },
];

// Skills, grouped. Only list what your projects or certificates show; edit freely.
export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'Python'] },
  { group: 'Web & mobile', items: ['Next.js', 'React Native', 'Nuxt.js'] },
  { group: 'Backend & APIs', items: ['Supabase', 'Stripe', 'Google Maps API', 'Gemini API', 'LLM APIs', 'Polygon'] },
  { group: 'Security', items: ['Wazuh (SIEM)', 'Sysmon', 'Shuffle (SOAR)', 'MITRE ATT&CK'] },
];
