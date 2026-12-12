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
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python'] },
  { group: 'Web & mobile', items: ['Next.js', 'React', 'React Native', 'Nuxt.js'] },
  { group: 'Backend & APIs', items: ['Supabase', 'Stripe', 'Google Maps API', 'Gemini API', 'LLM APIs', 'Polygon'] },
  { group: 'Security', items: ['Wazuh (SIEM)', 'Sysmon', 'Shuffle (SOAR)', 'MITRE ATT&CK'] },
];

// Brand logos for the skills (Simple Icons, CC0, 24x24 paths).
// Skills without an official logo there (Wazuh, Sysmon, Shuffle, MITRE ATT&CK, LLM APIs) show as text only.
export const skillIcons: Record<string, string> = {
  'JavaScript': 'M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z',
  'TypeScript': 'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z',
  'Python': 'M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088',
  'Next.js': 'M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z',
  'React': 'M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z',
  'React Native': 'M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z',
  'Nuxt.js': 'M13.4642 19.8295h8.9218c.2834 0 .5618-.0723.8072-.2098a1.5899 1.5899 0 0 0 .5908-.5732 1.5293 1.5293 0 0 0 .216-.783 1.529 1.529 0 0 0-.2167-.7828L17.7916 7.4142a1.5904 1.5904 0 0 0-.5907-.573 1.6524 1.6524 0 0 0-.807-.2099c-.2833 0-.5616.0724-.807.2098a1.5904 1.5904 0 0 0-.5907.5731L13.4642 9.99l-2.9954-5.0366a1.5913 1.5913 0 0 0-.591-.573 1.6533 1.6533 0 0 0-.8071-.2098c-.2834 0-.5617.0723-.8072.2097a1.5913 1.5913 0 0 0-.591.573L.2168 17.4808A1.5292 1.5292 0 0 0 0 18.2635c-.0001.2749.0744.545.216.783a1.59 1.59 0 0 0 .5908.5732c.2454.1375.5238.2098.8072.2098h5.6003c2.219 0 3.8554-.9454 4.9813-2.7899l2.7337-4.5922L16.3935 9.99l4.3944 7.382h-5.8586ZM7.123 17.3694l-3.9083-.0009 5.8586-9.8421 2.9232 4.921-1.9572 3.2892c-.7478 1.1967-1.5972 1.6328-2.9163 1.6328z',
  'Supabase': 'M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z',
  'Stripe': 'M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z',
  'Google Maps API': 'M19.527 4.799c1.212 2.608.937 5.678-.405 8.173-1.101 2.047-2.744 3.74-4.098 5.614-.619.858-1.244 1.75-1.669 2.727-.141.325-.263.658-.383.992-.121.333-.224.673-.34 1.008-.109.314-.236.684-.627.687h-.007c-.466-.001-.579-.53-.695-.887-.284-.874-.581-1.713-1.019-2.525-.51-.944-1.145-1.817-1.79-2.671L19.527 4.799zM8.545 7.705l-3.959 4.707c.724 1.54 1.821 2.863 2.871 4.18.247.31.494.622.737.936l4.984-5.925-.029.01c-1.741.601-3.691-.291-4.392-1.987a3.377 3.377 0 0 1-.209-.716c-.063-.437-.077-.761-.004-1.198l.001-.007zM5.492 3.149l-.003.004c-1.947 2.466-2.281 5.88-1.117 8.77l4.785-5.689-.058-.05-3.607-3.035zM14.661.436l-3.838 4.563a.295.295 0 0 1 .027-.01c1.6-.551 3.403.15 4.22 1.626.176.319.323.683.377 1.045.068.446.085.773.012 1.22l-.003.016 3.836-4.561A8.382 8.382 0 0 0 14.67.439l-.009-.003zM9.466 5.868L14.162.285l-.047-.012A8.31 8.31 0 0 0 11.986 0a8.439 8.439 0 0 0-6.169 2.766l-.016.018 3.665 3.084z',
  'Gemini API': 'M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81',
  'Polygon': 'm17.82 16.342 5.692-3.287A.98.98 0 0 0 24 12.21V5.635a.98.98 0 0 0-.488-.846l-5.693-3.286a.98.98 0 0 0-.977 0L11.15 4.789a.98.98 0 0 0-.489.846v11.747L6.67 19.686l-3.992-2.304v-4.61l3.992-2.304 2.633 1.52V8.896L7.158 7.658a.98.98 0 0 0-.977 0L.488 10.945a.98.98 0 0 0-.488.846v6.573a.98.98 0 0 0 .488.847l5.693 3.286a.981.981 0 0 0 .977 0l5.692-3.286a.98.98 0 0 0 .489-.846V6.618l.072-.041 3.92-2.263 3.99 2.305v4.609l-3.99 2.304-2.63-1.517v3.092l2.14 1.236a.981.981 0 0 0 .978 0v-.001Z',
};

// Official brand colours (Simple Icons). Next.js is black, so it uses the text colour instead to stay visible in dark mode.
export const skillColors: Record<string, string> = {
  'TypeScript': '#3178C6',
  'JavaScript': '#F7DF1E',
  'Python': '#3776AB',
  'React': '#61DAFB',
  'React Native': '#61DAFB',
  'Nuxt.js': '#00DC82',
  'Supabase': '#3FCF8E',
  'Stripe': '#635BFF',
  'Google Maps API': '#4285F4',
  'Gemini API': '#8E75B2',
  'Polygon': '#7B3FE4',
};
