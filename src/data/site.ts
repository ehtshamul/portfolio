/**
 * SINGLE SOURCE OF TRUTH
 * ----------------------
 * Every piece of personal, professional and website copy lives here so the
 * site can be updated without touching component logic. Nothing is invented:
 * fields with no verified value are `null` or empty arrays.
 */

export type SkillItem = { name: string; icon: string };
export type SkillGroup = { id: string; label: string; items: SkillItem[] };

export type Project = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  tags: string[];
  status: string;
  description: string;
  points: string[];
  stack: string[];
  image: string;
  href?: string;
};

export type TimelineEntry = {
  id: string;
  title: string;
  organisation: string;
  period: string;
  note?: string;
  points: string[];
};

export type EducationEntry = {
  id: string;
  title: string;
  organisation: string;
  period: string;
  detail?: string;
};

export const site = {
  name: "Ehtsham Ul Haq",
  firstName: "Ehtsham",
  monogram: "EH",
  title: "Librarian | Library Systems & Automation",
  location: "Rawalpindi, Pakistan",
  email: "etheshamulhaq.librarian@gmail.com",
  /** Pending: will be shown once provided. */
  phone: null as string | null,
  /** Empty by design - real URLs only, no invented links. */
  socials: [] as { label: string; url: string }[],
  metaDescription:
    "Portfolio of Ehtsham Ul Haq - Librarian specialising in library systems, automation, digital libraries, cataloguing and information management.",

  hero: {
    rolePrefix: "Librarian, crafting",
    rotating: ["library systems", "digital repositories", "information access", "web platforms"],
    intro:
      "Information Management graduate from the University of the Punjab, Lahore - blending traditional library services with modern digital technology: Koha, DSpace, cataloguing and web development.",
    primaryCta: "View my work",
    secondaryCta: "Let's talk",
  },

  stats: [
    { value: 4, suffix: "", label: "Featured projects" },
    { value: 20, suffix: "+", label: "Tools & technologies" },
    { value: 3, suffix: "", label: "Languages spoken" },
  ],

  statusLine:
    "Completing ongoing academic requirements (zero semester), expected around December 2026. Open to full-time opportunities, internships and collaborations.",

  buildCards: [
    { title: "Systems", sub: "Koha · Automation", icon: "library" },
    { title: "Repositories", sub: "DSpace · Calibre", icon: "repository" },
    { title: "Web Apps", sub: "Next.js · MERN", icon: "web" },
    { title: "Cataloguing", sub: "MARC21 · DDC", icon: "catalogue" },
  ],

  currently: {
    eyebrow: "Currently",
    title: "Punjab University Press Club website",
    status: "In Progress",
    note: "Focusing on site structure, information presentation and user experience.",
  },

  skillsHeading: {
    index: "01",
    label: "Skills",
    title: ["My", "tech", "universe"],
    description:
      "The tools and practices I use to organise knowledge - from MARC records and library systems to repositories and the web.",
  },

  skills: [
    {
      id: "library",
      label: "Library Systems",
      items: [
        { name: "Koha LMS", icon: "koha" },
        { name: "DSpace", icon: "dspace" },
        { name: "OPAC", icon: "opac" },
        { name: "Circulation Management", icon: "circulation" },
        { name: "Acquisition & Collection", icon: "collection" },
        { name: "Reference Services", icon: "reference" },
        { name: "Digital Libraries & Digitization", icon: "digitization" },
      ],
    },
    {
      id: "cataloguing",
      label: "Cataloguing & Metadata",
      items: [
        { name: "MARC21", icon: "marc" },
        { name: "Dewey Decimal (DDC)", icon: "ddc" },
        { name: "AACR2 & RDA", icon: "rda" },
        { name: "Subject Headings", icon: "subject" },
        { name: "Cataloguing & Classification", icon: "catalogue" },
      ],
    },
    {
      id: "research",
      label: "Research & Retrieval",
      items: [
        { name: "PubMed", icon: "pubmed" },
        { name: "JSTOR", icon: "jstor" },
        { name: "IEEE Xplore", icon: "ieee" },
        { name: "Google Advanced Search", icon: "google" },
        { name: "Academic Databases", icon: "database" },
        { name: "Information Retrieval", icon: "search" },
      ],
    },
    {
      id: "digital",
      label: "Digital & Technical",
      items: [
        { name: "Calibre", icon: "calibre" },
        { name: "Calibre-Web", icon: "calibre" },
        { name: "WordPress", icon: "wordpress" },
        { name: "Website Development", icon: "web" },
        { name: "Repository Management", icon: "repository" },
        { name: "Database Management", icon: "mysql" },
        { name: "AI Tools & Workflows", icon: "ai" },
        { name: "React · Node · MongoDB", icon: "react" },
      ],
    },
  ] satisfies SkillGroup[],

  orbit: [
    { name: "Koha", icon: "koha" },
    { name: "DSpace", icon: "dspace" },
    { name: "MARC21", icon: "marc" },
    { name: "OPAC", icon: "opac" },
    { name: "DDC", icon: "ddc" },
    { name: "Calibre", icon: "calibre" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MySQL", icon: "mysql" },
    { name: "React", icon: "react" },
    { name: "Node.js", icon: "nodejs" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "WordPress", icon: "wordpress" },
  ],

  expertiseHeading: {
    label: "Core expertise",
    title: "What I bring to every project, end to end.",
  },

  expertise: [
    {
      index: "01",
      title: "Library Automation & Systems",
      description:
        "Working with Koha LMS configuration and workflows, OPAC customisation and circulation - connecting day-to-day library operations to modern automation.",
      tools: ["Koha", "OPAC", "Circulation"],
    },
    {
      index: "02",
      title: "Cataloguing & Metadata",
      description:
        "MARC21 records, AACR2/RDA, DDC classification and subject headings - organising collections so they can be found, cited and trusted.",
      tools: ["MARC21", "DDC", "RDA"],
    },
    {
      index: "03",
      title: "Digital Repositories & Digitisation",
      description:
        "DSpace institutional repository work (Angular, Java, PostgreSQL, Solr, Tomcat, Maven), digital collections, Calibre-Web catalogues and preservation-minded digitisation.",
      tools: ["DSpace", "Calibre-Web", "PostgreSQL"],
    },
    {
      index: "04",
      title: "Web Development & Digital Presence",
      description:
        "Building library websites and information platforms with the MERN stack, WordPress and modern web technologies - including the Punjab University Press Club website.",
      tools: ["React", "Node.js", "WordPress"],
    },
    {
      index: "05",
      title: "Information Services & Research Support",
      description:
        "Reference services and information retrieval across PubMed, JSTOR and IEEE Xplore - helping users find exactly what they need.",
      tools: ["PubMed", "JSTOR", "IEEE Xplore"],
    },
  ],

  projectsHeading: {
    index: "02",
    label: "Work",
    title: ["Selected", "projects"],
    description:
      "Practical work across library systems, repositories and the web - with honest status labels.",
  },

  projects: [
    {
      id: "koha",
      index: "01",
      title: "Koha Library Management System",
      shortTitle: "Koha LMS",
      category: "Library Automation",
      tags: ["Library Automation", "Koha"],
      status: "Ongoing exploration",
      description:
        "Working hands-on with Koha library automation - exploring its configuration and functionality, and experimenting with AI integration and local AI-assisted workflows.",
      points: [
        "Configured core Koha modules and explored automation workflows",
        "Customised the OPAC and worked with circulation rules",
        "Exploring local AI-assisted workflows inside a library system",
      ],
      stack: ["Koha", "OPAC", "MySQL", "Linux"],
      image: "/projects/project-koha.webp",
    },
    {
      id: "dspace",
      index: "02",
      title: "DSpace Institutional Repository",
      shortTitle: "DSpace Repository",
      category: "Digital Repository",
      tags: ["Repository", "Digital Libraries"],
      status: "In development",
      description:
        "Working toward a DSpace 10 institutional repository environment - focused on digital collections, repository management and institutional information access.",
      points: [
        "Repository environment with Angular, Java, PostgreSQL, Solr, Tomcat, Node.js and Maven",
        "Organising communities, collections and digital resources",
        "Configuring metadata, access and repository workflows",
      ],
      stack: ["DSpace 10", "Angular", "Java", "PostgreSQL", "Solr", "Tomcat", "Node.js", "Maven"],
      image: "/projects/project-dspace.webp",
    },
    {
      id: "press-club",
      index: "03",
      title: "Punjab University Press Club Website",
      shortTitle: "Press Club Website",
      category: "Web Development",
      tags: ["Web Development", "Information Architecture"],
      status: "In Progress",
      description:
        "Currently developing the University of the Punjab Press Club website - focused on website structure, information presentation and a clear user experience.",
      points: [
        "Planning site structure and content organisation",
        "Designing for readable information presentation",
        "Building a responsive user experience",
      ],
      stack: ["Web Development", "Information Architecture", "UX"],
      image: "/projects/project-press-club.webp",
    },
    {
      id: "digital-library",
      index: "04",
      title: "Digital Library & Library Web Projects",
      shortTitle: "Digital Library",
      category: "Digital Library",
      tags: ["Digital Library", "E-books"],
      status: "Ongoing exploration",
      description:
        "Exploring Calibre and Calibre-Web for digital content organisation and online information access - developing modern library solutions that stay easy to use.",
      points: [
        "Deployed Calibre-Web for browser-based access to a digital catalogue",
        "Organised e-book metadata across EPUB, PDF and MOBI formats",
        "Exploring modern web solutions for library services",
      ],
      stack: ["Calibre", "Calibre-Web", "MySQL", "Ubuntu"],
      image: "/projects/project-calibre.webp",
    },
  ] satisfies Project[],

  experienceHeading: {
    index: "03",
    label: "Journey",
    title: ["Experience", "&", "education"],
    description:
      "Practical exposure to library operations, information organisation and modern library services.",
  },

  internships: [
    {
      id: "intern-uet",
      title: "Library & Information Management Intern",
      organisation: "University of Engineering and Technology (UET), Lahore",
      period: "19 Jan 2026 – 30 Apr 2026",
      points: [
        "Assisted with cataloguing, classification and shelving of library resources",
        "Supported circulation desk operations - issuing, returning and renewing books",
        "Maintained library records and helped patrons with resource searches and reference queries",
      ],
    },
    {
      id: "intern-fusst",
      title: "Librarian Intern",
      organisation: "Foundation University (FUSST), Islamabad",
      period: "Aug 2026 – Present",
      note: "Dates and current status pending final confirmation",
      points: [
        "Assisting with cataloguing and record-keeping",
        "Organising collections and reading areas for better user access",
        "Supporting students with digital library services and document scanning",
      ],
    },
  ] satisfies TimelineEntry[],

  education: [
    {
      id: "edu-bs",
      title: "BS Information Management",
      organisation: "University of the Punjab, Lahore",
      period: "2022 – 2026",
      detail: "Completed · 16 years of education",
    },
    {
      id: "edu-fa",
      title: "F.A. (Information Technology)",
      organisation: "BISE Gujranwala",
      period: "Completed 2021",
    },
    {
      id: "edu-matric",
      title: "Matriculation (Science)",
      organisation: "BISE Gujranwala",
      period: "Completed 2019",
      detail: "772 / 1100 marks",
    },
  ] satisfies EducationEntry[],

  certifications: [
    { name: "Koha Training", org: "PASTIC National Centre for Science Library" },
    { name: "OPAC Training", org: "University of the Punjab" },
    { name: "Google Project Management", org: "Coursera" },
    { name: "IBM JavaScript Certification", org: "Coursera" },
    { name: "Google IT Support Professional Certificate", org: "Coursera", status: "In progress" },
  ],

  languages: ["English", "Urdu", "Punjabi"],

  spotlightHeading: {
    index: "04",
    label: "Spotlight",
    title: ["What I'm", "building", "toward"],
    description:
      "No borrowed quotes - just the work in progress, what I focus on, and where I'm heading.",
  },

  spotlight: [
    {
      id: "currently",
      eyebrow: "Currently working on",
      icon: "current",
      items: [
        "Punjab University Press Club website",
        "DSpace institutional repository environment",
        "FUSST library internship",
      ],
    },
    {
      id: "focus",
      eyebrow: "Technical focus",
      icon: "focus",
      items: [
        "Library automation with Koha",
        "MARC21 cataloguing & DDC",
        "DSpace repositories & digitisation",
        "MERN-stack web platforms",
      ],
    },
    {
      id: "interests",
      eyebrow: "Professional interests",
      icon: "interests",
      items: [
        "Digital libraries",
        "Institutional repositories",
        "AI & emerging technologies",
        "Research & information retrieval",
      ],
    },
    {
      id: "goals",
      eyebrow: "Future goals",
      icon: "goals",
      items: [
        "A fully automated, user-first digital library",
        "Growing a DSpace 10 repository practice",
        "AI-assisted information services",
      ],
    },
  ],

  interests: [
    "Library Automation",
    "Digital Libraries",
    "Institutional Repositories",
    "Information Management",
    "Digitization & Preservation",
    "AI & Emerging Technologies",
    "Website Development",
    "Research & Retrieval",
  ],

  together: {
    heading: ["Great", "information", "systems", "are", "built", "together"],
    sub: "Libraries, metadata and code - the pieces I keep connecting.",
  },

  codeRows: [
    [
      {
        file: "koha-opac.css",
        lines: [
          "// customising discovery",
          "#opac-main-search {",
          "  border-radius: 14px;",
          "}",
          ".results .title { font-weight: 600; }",
        ],
      },
      {
        file: "marc21-record",
        lines: [
          "245 10 $a Information management /",
          "260    $a Lahore : $b Punjab University,",
          "650  0 $a Library science $z Pakistan.",
        ],
      },
      {
        file: "dspace-metadata.xml",
        lines: [
          "<dc:title>Institutional Repository</dc:title>",
          "<dc:subject>Digital Libraries</dc:subject>",
          "<dc:type>Article</dc:type>",
        ],
      },
    ],
    [
      {
        file: "press-club/App.jsx",
        lines: ["export default function App() {", '  return <Hero title="Press Club" />;', "}"],
      },
      {
        file: "calibre-web/config.py",
        lines: ['CALIBRE_DBPATH = "/opt/calibre-web"', 'UPLOADED_BOOKS_PATH = "/library/e-books"'],
      },
      {
        file: "repository.ts",
        lines: [
          "export async function ingest(record) {",
          "  await metadata.validate(record);",
          "  return repository.store(record);",
          "}",
        ],
      },
    ],
  ],

  contact: {
    index: "05",
    label: "Contact",
    heading: ["Let's", "build", "something", "great", "together"],
    blurb:
      "Available for full-time opportunities, internships and collaborations in library systems, automation and digitisation. Tell me about your idea - I usually reply within a day.",
    resume: "/documents/Ehtsham_Ul_Haq_Resume.pdf",
    note: "The form opens your email app with the message pre-filled - nothing is sent to a server.",
  },

  portrait: {
    note: "The hero uses your photograph (public/photo.webp) in an arch frame. Replace the file with a newer photo any time.",
  },

  footer: {
    note: "Crafted with care.",
  },
} as const;

export type Site = typeof site;
