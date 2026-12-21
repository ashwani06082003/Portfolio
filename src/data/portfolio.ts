export interface ProjectGalleryView {
  label: string;
  image: string;
  fit?: "cover" | "contain";
  darkSurface?: boolean;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  category: "saas" | "ecommerce" | "web" | "healthcare";
  title: string;
  subtitle: string;
  description: string;
  contribution: string;
  highlights?: string[];
  status: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  coverImage: string;
  gallery?: ProjectGalleryView[];
  accentLabel: string;
  featured?: boolean;
  flagship?: boolean;
}

export interface TechCategory {
  id: "backend" | "frontend" | "databases" | "integrations" | "tools";
  label: string;
  description: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
}

export interface ResearchPaper {
  title: string;
  journal: string;
  year: string;
  summary: string;
  topics: string[];
  paperUrl?: string;
}

export const portfolioConfig = {
  person: {
    name: "Ashwani",
    fullName: "Ashwani Dwivedi",
    brandMark: "AD.",
    role: "Full-Stack .NET & SaaS Developer",
    headline: [
      "Full-Stack Developer building",
      ".NET platforms, SaaS architectures",
      "& database-driven business apps.",
    ],
    tagline:
      "Specialising in ASP.NET Core, ASP.NET MVC, C#, SQL Server, and Next.js — building reliable production software for multi-tenant platforms, e-commerce operations, and business workflows.",
    aboutIntro:
      "I work across the full software lifecycle — from responsive React, Next.js, Tailwind CSS, and Bootstrap 5 interfaces to reliable ASP.NET Core MVC backends, ADO.NET / SQL Server stored procedures, and multi-tenant SaaS architectures.",
    aboutPhilosophy:
      "Production software demands clarity, speed, and maintainability. Whether writing transactional MSSQL stored procedures, integrating Razorpay billing and inventory workflows, or building practical admin dashboards, I focus on clean code and dependable delivery.",
    aboutInterests: [
      "ASP.NET Core, MVC & .NET Framework 4.8",
      "Multi-Tenant SaaS & Admin Dashboards",
      "Next.js, React & TypeScript UIs",
      "SQL Query & Stored Procedure Design (MSSQL / PostgreSQL / MySQL)",
    ],
    location: "Lucknow, India",
    timezone: "IST (UTC+5:30)",
    availability: {
      available: true,
      label: "Available for Full-Stack & .NET Opportunities",
    },
    email: "bhanuking0786@gmail.com",
    web3formsKey: "6137a9c7-b292-44ac-a7d6-850ee4364194",
    cvUrl: "/cv/Ashwani_Dwivedi_Resume.pdf",
    portraitImage: "/images/portrait.jpg",
  },

  seo: {
    title:
      "Ashwani Dwivedi — Full-Stack & .NET Developer | SaaS, MVC & Next.js",
    description:
      "Portfolio of Ashwani Dwivedi — Full-Stack & .NET Developer building production SaaS platforms, e-commerce systems, and modern web applications with .NET Core, C#, Next.js, React, and SQL.",
    siteUrl: "https://ashwani-dwivedi.vercel.app",
  },

  socials: [
    { label: "GitHub", href: "https://github.com/ashwani06082003" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ashwani-dwivedi-dev",
    },
  ],

  navLinks: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  projects: [
    {
      id: "tentsaas",
      index: "01",
      category: "saas",
      title: "TentSaaS",
      subtitle: "Multi-Tenant Rental & Operations SaaS",
      description:
        "A multi-tenant SaaS platform built for event rental businesses, featuring a Super Admin Platform Command Center, Tenant Owner Dashboard, live inventory allocation, and multi-event booking workflows.",
      contribution:
        "Architected and built the multi-tenant portal, SuperAdmin impersonation, real-time godown dispatch & return tracking, and multi-event booking engine.",
      highlights: [
        "Multi-tenant workspace isolation with SuperAdmin impersonation and platform audit trail",
        "Real-time godown dispatch, return tracking, and live stock availability checks",
        "Multi-event booking builder supporting Haldi, Barat, and Reception schedules in one invoice",
      ],
      status: "Private SaaS",
      techStack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "PostgreSQL",
      ],
      coverImage: "/images/projects/tentsaas-superadmin.jpg",
      gallery: [
        {
          label: "Super Admin",
          image: "/images/projects/tentsaas-superadmin.jpg",
          fit: "contain",
          darkSurface: true,
          caption: "Platform-wide tenant overview and audit log (fresh 1440×900 demo capture pending).",
        },
        {
          label: "Multi-Event Booking",
          image: "/images/projects/tentsaas-booking.jpg",
          fit: "contain",
          caption: "Multi-event rental booking workflow with live bill summary (fresh 1440×900 capture pending).",
        },
      ],
      accentLabel: "MULTI-TENANT SAAS",
      featured: true,
      flagship: true,
    },
    {
      id: "edigitronix",
      index: "02",
      category: "ecommerce",
      title: "Edigitronix",
      subtitle: "E-Commerce Storefront & OMS Admin Panel",
      description:
        "Full-stack electronics & IoT components e-commerce platform paired with a custom enterprise admin panel for revenue analytics, order management, live SKU inventory ledgers, and automated shipping.",
      contribution:
        "Engineered the storefront, Razorpay checkout, C# business logic, MSSQL stored procedures, and the Admin OMS, Inventory Ledger, and Customer Management modules.",
      highlights: [
        "End-to-end Razorpay checkout integrated with C# business logic and transactional MSSQL procedures",
        "Admin OMS tracking revenue trends, pending dispatch queues, shipments, and inventory risk",
        "Master SKU inventory ledger with on-hand / reserved / in-transit counts and Excel/PDF export",
      ],
      status: "Live Production",
      techStack: [
        "ASP.NET MVC",
        ".NET Core",
        "C#",
        "MSSQL",
        "ADO.NET",
        "Razorpay API",
        "Bootstrap 5",
        "jQuery",
      ],
      liveUrl: "https://edigitronix.com/",
      coverImage: "/images/projects/edigitronix.png",
      gallery: [
        {
          label: "Live Storefront",
          image: "/images/projects/edigitronix.png",
          fit: "cover",
          caption: "Production electronics & IoT storefront at edigitronix.com.",
        },
        {
          label: "Admin Dashboard",
          image: "/images/projects/edigitronix-admin.jpg",
          fit: "contain",
          caption: "Revenue analytics, order queue, and fulfillment monitoring panel.",
        },
        {
          label: "Inventory Ledger",
          image: "/images/projects/edigitronix-inventory.jpg",
          fit: "contain",
          caption: "Master SKU stock ledger with live quantity adjustments and exports.",
        },
      ],
      accentLabel: "E-COMMERCE & OMS",
      featured: true,
      flagship: true,
    },
    {
      id: "eduluiza",
      index: "03",
      category: "saas",
      title: "Eduluiza",
      subtitle: "Online Academy & Executive SaaS CMS",
      description:
        "An educational platform and custom Executive SaaS CMS enabling real-time telemetry, visual page block editing, course & instructor management, and demo booking CRM.",
      contribution:
        "Built the responsive academy frontend and the Executive SaaS Admin CMS with SQL Server audit trails, role-based privileges, and dynamic visual page blocks.",
      highlights: [
        "Role-based Executive SaaS CMS backed by SQL Server audit trails and dynamic page blocks",
        "Course, instructor, and demo-booking CRM workflows managed from one portal",
        "Responsive academy frontend built with ASP.NET Core Razor Pages and AJAX",
      ],
      status: "Live Production",
      techStack: [
        "ASP.NET Core",
        "C#",
        "Razor Pages",
        "MSSQL",
        "Bootstrap 5",
        "AJAX",
      ],
      liveUrl: "https://eduluiza.com/",
      coverImage: "/images/projects/eduluiza.png",
      gallery: [
        {
          label: "Live Website",
          image: "/images/projects/eduluiza.png",
          fit: "cover",
          caption: "Public academy site at eduluiza.com (CMS screenshot removed pending clean 1440×900 recapture).",
        },
      ],
      accentLabel: "EDTECH & SAAS CMS",
      featured: true,
      flagship: true,
    },
    {
      id: "webdigitronix",
      index: "04",
      category: "web",
      title: "Webdigitronix",
      subtitle: "Digital & Software Solutions Corporate Platform",
      description:
        "Corporate web platform for Webdigitronix Softlabs Pvt Ltd showcasing SEO, custom software, web/mobile services, training programs, and dynamic client lead funnels.",
      contribution:
        "Developed dynamic Razor views, responsive Bootstrap 5 layouts, service pages, and backend lead capture workflows.",
      status: "Live Production",
      techStack: [
        "ASP.NET MVC",
        "C#",
        "Razor",
        "MSSQL",
        "Bootstrap 5",
        "jQuery",
      ],
      liveUrl: "https://webdigitronix.com/",
      coverImage: "/images/projects/webdigitronix.png",
      accentLabel: "CORPORATE PLATFORM",
      featured: true,
    },
    {
      id: "matchdmedia",
      index: "05",
      category: "web",
      title: "MatchDMedia",
      subtitle: "Influencer & Creator Marketing Platform",
      description:
        "A high-conversion agency platform connecting brands with creator networks for data-driven influencer and meme marketing campaigns.",
      contribution:
        "Implemented the full responsive frontend, interactive campaign showcases, case study pages, and backend inquiry workflows.",
      status: "Live Production",
      techStack: [
        "ASP.NET Core",
        "C#",
        "HTML5 / CSS3",
        "JavaScript",
        "Bootstrap 5",
        "MSSQL",
      ],
      liveUrl: "https://matchdmedia.com/",
      coverImage: "/images/projects/matchdmedia.png",
      accentLabel: "MARKETING PLATFORM",
      featured: false,
    },
    {
      id: "harikagreenenergy",
      index: "06",
      category: "web",
      title: "Harika Green Energy",
      subtitle: "Biogas & Renewable Energy Web Platform",
      description:
        "Corporate web presence for Harika Green Energy highlighting biogas plants, organic waste management solutions, and sustainable energy projects.",
      contribution:
        "Built the responsive UI, project showcase pages, preloader transitions, and dynamic contact/service modules.",
      status: "Live Production",
      techStack: [
        "ASP.NET Core",
        "C#",
        "Bootstrap 5",
        "JavaScript",
        "MSSQL",
      ],
      liveUrl: "https://harikagreenenergy.com/",
      coverImage: "/images/projects/harikagreenenergy.png",
      accentLabel: "CLEAN ENERGY WEB",
      featured: false,
    },
    {
      id: "gopinathpiti",
      index: "07",
      category: "web",
      title: "Gopinath Private ITI",
      subtitle: "Vocational Institute & Admissions Portal",
      description:
        "Institutional portal for Gopinath Private ITI (Ghazipur, UP) featuring vocational trade programs (ITI Fitter & Electrician), admission details, and faculty information.",
      contribution:
        "Delivered full-stack Razor Pages & MVC implementation with mobile-responsive Bootstrap 5 layouts and dynamic content management.",
      status: "Live Production",
      techStack: [
        "ASP.NET Core",
        "C#",
        "Razor Pages",
        "ADO.NET",
        "MSSQL",
        "Bootstrap 5",
      ],
      liveUrl: "https://gopinathpiti.com/",
      coverImage: "/images/projects/gopinathpiti.png",
      accentLabel: "INSTITUTIONAL PORTAL",
      featured: false,
    },
    {
      id: "vmsmedi",
      index: "08",
      category: "healthcare",
      title: "Vidhyachal Medical Store",
      subtitle: "UPFSDA Licensed Pharmacy & Live Stock Portal",
      description:
        "UPFSDA & DPCO-2013 compliant licensed pharmacy portal providing live weekly medicine availability, transparent PTR/PTC pricing, and downloadable inventory PDFs.",
      contribution:
        "Built the full-stack inventory display, SQL Server data queries, compliance metadata views, and responsive UI.",
      status: "Live Production",
      techStack: ["ASP.NET MVC", "C#", "MSSQL", "ADO.NET", "Bootstrap 5"],
      liveUrl: "https://vmsmedi.com/",
      coverImage: "/images/projects/vmsmedi.png",
      accentLabel: "PHARMACY PORTAL",
      featured: false,
    },
    {
      id: "smsmedi",
      index: "09",
      category: "healthcare",
      title: "Shashi Medical Store",
      subtitle: "UPFSDA Licensed Pharmacy & Inventory Portal",
      description:
        "Lucknow-based UPFSDA & DPCO-2013 verified licensed pharmacy portal with live weekly medicine stock listings, PTR/PTC pricing, and downloadable PDF stock sheets.",
      contribution:
        "Implemented the full-stack ASP.NET MVC portal, database-driven stock tables, and mobile-friendly layouts.",
      status: "Live Production",
      techStack: ["ASP.NET MVC", "C#", "MSSQL", "ADO.NET", "Bootstrap 5"],
      liveUrl: "http://smsmedi.com/",
      coverImage: "/images/projects/smsmedi.png",
      accentLabel: "PHARMACY PORTAL",
      featured: false,
    },
    {
      id: "indumedi",
      index: "10",
      category: "healthcare",
      title: "Indu Medical Store",
      subtitle: "UPFSDA Licensed Pharmacy & Compliance Portal",
      description:
        "UPFSDA & DPCO-2013 verified licensed pharmacy portal showcasing live medicine availability, PTR/PTC pricing, pharmacist registration details, and downloadable inventory PDFs.",
      contribution:
        "Developed the end-to-end MVC Razor views, SQL-backed medicine catalog, and responsive pharmacy interface.",
      status: "Live Production",
      techStack: ["ASP.NET MVC", "C#", "MSSQL", "ADO.NET", "Bootstrap 5"],
      liveUrl: "http://indumedi.com/",
      coverImage: "/images/projects/indumedi.png",
      accentLabel: "PHARMACY PORTAL",
      featured: false,
    },
  ] satisfies ProjectItem[],

  techCategories: [
    {
      id: "backend",
      label: "Backend (.NET & Node)",
      description:
        "Building production server-side architectures, APIs, and business engines with .NET and modern runtimes.",
      items: [
        { name: "C#, .NET Framework 4.8 & ASP.NET Core", context: "Core Business Engines & APIs" },
        { name: "ASP.NET MVC & Razor Pages", context: "Full-Stack Web Applications" },
        { name: "ADO.NET", context: "High-Performance Data Access" },
        { name: "Node.js", context: "JavaScript Backend Services" },
        { name: "ASP.NET Identity", context: "Authentication & Role Access" },
      ],
    },
    {
      id: "frontend",
      label: "Frontend",
      description:
        "Crafting responsive, interactive interfaces across both modern React/Next.js and classic MVC stacks.",
      items: [
        { name: "Next.js & React", context: "App Router, SSR & SaaS UIs" },
        { name: "TypeScript & JavaScript", context: "Type-Safe & Dynamic Client Logic" },
        { name: "Tailwind CSS", context: "Modern Utility Design Systems" },
        { name: "Bootstrap 5", context: "Responsive Production Portals" },
        { name: "jQuery & AJAX", context: "Dynamic Partial Updates & Forms" },
        { name: "HTML5 & CSS3", context: "Semantic, Accessible Markup" },
      ],
    },
    {
      id: "databases",
      label: "Databases",
      description:
        "Designing relational schemas, stored procedures, and transaction-safe financial & inventory queries.",
      items: [
        { name: "MS SQL Server (MSSQL)", context: "Stored Procedures & Query Tuning" },
        { name: "PostgreSQL", context: "Multi-Tenant SaaS Persistence" },
        { name: "MySQL", context: "Relational Web Applications" },
        { name: "SSMS & Query Optimization", context: "Stored Procedure & Index Tuning" },
      ],
    },
    {
      id: "integrations",
      label: "Auth, Payments & SaaS",
      description:
        "Connecting payment gateways, OAuth providers, analytics dashboards, and automated background jobs.",
      items: [
        { name: "Razorpay API", context: "E-Commerce & SaaS Wallet Billing" },
        { name: "Google OAuth", context: "Single Sign-On Authentication" },
        { name: "Google Looker Studio", context: "Embedded Business Analytics" },
        { name: "Automated Cron & File Ops", context: "ZIP Processing & 24h Auto-Wipe" },
      ],
    },
    {
      id: "tools",
      label: "Tools & Workflow",
      description:
        "Development, debugging, deployment, and version control tools used in daily production work.",
      items: [
        { name: "Visual Studio & VS Code", context: "Primary IDEs & Debugging" },
        { name: "Git & GitHub", context: "Version Control & Collaboration" },
        { name: "Vercel", context: "Next.js Edge Deployment" },
        { name: "FileZilla", context: "Production Server Deployment" },
      ],
    },
  ] satisfies TechCategory[],

  capabilities: [
    {
      index: "01",
      title: "Web Application Development",
      description:
        "Building fast, mobile-responsive web applications and institutional portals using Next.js, React, ASP.NET Core MVC, Tailwind CSS, and Bootstrap 5.",
      deliverables: [
        "Next.js & React Apps",
        "ASP.NET MVC & Razor",
        "Responsive UI Systems",
      ],
    },
    {
      index: "02",
      title: "Backend Engineering",
      description:
        "Architecting C# business engines, REST APIs, ASP.NET Identity authentication, and optimized MSSQL / PostgreSQL / MySQL database layers.",
      deliverables: [
        ".NET Framework 4.8 & ASP.NET Core",
        "Stored Procedures & ADO.NET",
        "Auth & Security Flows",
      ],
    },
    {
      index: "03",
      title: "SaaS & Admin Systems",
      description:
        "Engineering multi-tenant SaaS platforms, custom OMS admin dashboards, live inventory ledgers, and Razorpay billing workflows.",
      deliverables: [
        "Multi-Tenant Command Centers",
        "Order & Inventory OMS",
        "Wallet & Payment Engines",
      ],
    },
    {
      index: "04",
      title: "Automation & Integrations",
      description:
        "Integrating payment gateways, Google OAuth, Looker Studio analytics, asynchronous file/ZIP processing, and scheduled cleanup jobs.",
      deliverables: [
        "Razorpay & OAuth APIs",
        "Automated Cron Pipelines",
        "Analytics & Telemetry",
      ],
    },
  ] satisfies CapabilityItem[],

  experience: [
    {
      id: "webdigitronix-exp",
      period: "Dec 2025 – Present",
      role: "Full-Stack & .NET Engineer",
      organization: "Webdigitronix",
      location: "Lucknow, India",
      type: "Production Engineering",
      summary:
        "Engineering production web platforms, multi-tenant SaaS command centers, and high-throughput e-commerce OMS systems for agency and business clients.",
      highlights: [
        "Tuned MSSQL stored procedures and ADO.NET data-access layers for live client applications.",
        "Implemented ASP.NET Identity and Google OAuth authentication across multiple live client portals.",
        "Architected and launched production platforms including Edigitronix, Eduluiza, Webdigitronix, and licensed healthcare & institutional portals.",
        "Delivered mobile-responsive Bootstrap 5 & Next.js interfaces with end-to-end production reliability.",
      ],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      level: "Graduation",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "National PG College, Lucknow",
      period: "2022 – Sept 2025",
      highlight: "Software Engineering, Databases, Web Systems & Cybersecurity · College Techfest Event Coordinator (100+ participants)",
    },
    {
      level: "Class 12 (PCM)",
      degree: "Senior Secondary (Intermediate) — 85%",
      institution: "Career Convent College, Lucknow",
      period: "PCM Stream",
      highlight: "Physics, Chemistry & Mathematics",
    },
    {
      level: "Class 10",
      degree: "Secondary (High School) — 90%",
      institution: "Career Convent College, Lucknow",
      period: "High School",
      highlight: "Foundation in Science & Mathematics",
    },
  ],

  research: [
    {
      title: "Phishing in Cybersecurity: Risks & Defence",
      journal: "IJSREM",
      year: "2024",
      summary:
        "A peer-reviewed undergraduate research paper examining phishing attack vectors, social engineering mechanisms, detection methodologies, and defensive countermeasures.",
      topics: [
        "Phishing Taxonomy",
        "Detection Mechanisms",
        "Security Countermeasures",
      ],
      paperUrl: "", // Optional: add publication URL
    },
    {
      title: "A* Heuristics for Autonomous Vehicles",
      journal: "IJRAW",
      year: "2024",
      summary:
        "Peer-reviewed undergraduate research analyzing A* pathfinding heuristic optimizations for autonomous vehicle navigation and obstacle avoidance.",
      topics: ["A* Pathfinding", "Heuristics", "Autonomous Navigation"],
      paperUrl: "", // Optional: add publication URL
    },
  ] satisfies ResearchPaper[],
} as const;
