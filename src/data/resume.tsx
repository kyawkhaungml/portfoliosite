import { Icons } from "@/components/icons";
import { FileTextIcon, HomeIcon } from "lucide-react";

export const DATA = {
  name: "Kyaw Khaung Myo Lwin",
  initials: "KKML",
  url: "https://kylelwin.com",
  location: "New York, NY",
  locationLink: "https://www.google.com/maps/place/new+york,+ny",
  description:
    "Software Engineer and Entrepreneur|Aspiring Forward Deployed Engineer. I love building things and finding solutions to help people.",
  summary:
    "Hi! I’m a software engineer, entrepreneur, and aspiring Forward Deployed Engineer passionate about building and scaling products with data and AI. I co-founded NiBL, a food delivery startup in NYC, where I built the production stack, including the consumer app, driver portal, real-time GPS tracking, automated ETL pipelines, and an AI-powered intelligence platform for brand partners.\n\nI enjoy working directly with customers, understanding their unique challenges, and building tailored technical solutions to solve them. Ultimately, I’m driven by the belief that technology and AI can make a meaningful impact on the world and help move humanity forward.",
  avatarUrl: "/profile.jpg",
  skills: {
    "Programming Languages": [
      "Python",
      "JavaScript/TypeScript",
      "Java",
      "SQL",
      "PHP",
      "C++",
      "Rust",
      "Kotlin",
    ],
    "Libraries & Frameworks": [
      "React",
      "Next.js",
      "Express.js",
      "Tailwind",
      "Django",
      "Flask",
      "Zustand",
      "Three.js",
      "Scikit-learn",
      "OpenCV",
      "Pillow",
      "Tesseract OCR",
      "BeautifulSoup",
      "pytest",
      "Playwright",
      "RESTful APIs",
      "Stripe API",
    ],
    "AI & LLM": [
      "Anthropic API",
      "OpenAI API",
      "LangChain",
      "LangGraph",
      "Ollama (Llama 3.2)",
      "RAG",
      "Prompt Engineering",
    ],
    "Databases": [
      "PostgreSQL (JSONB)",
      "Microsoft SQL Server",
      "MongoDB",
      "Supabase",
      "AWS DynamoDB",
    ],
    "Development Tools": [
      "Claude Code",
      "Replit",
      "Docker",
      "AWS",
      "Vercel",
      "Node.js",
      "Google Cloud",
      "Railway",
      "GitHub",
      "Git",
      "Bash",
      "pip",
      "npm",
    ],
  },
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/resume.pdf", icon: FileTextIcon, label: "Resume", external: true },
  ],
  contact: {
    email: "kyawkhaung.ml01@gmail.com",
    tel: "+1 (917) 279-2972",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/kyawkhaungml",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kyaw-khaung-myo-lwin/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/KyleLwin01",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com/@KyawKhaungMyoLwin",
        icon: Icons.youtube,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:kyawkhaung.ml01@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "NiBL",
      href: "https://nibl.food",
      badges: [],
      location: "New York, NY",
      title: "Software Engineer & Founder",
      logoUrl: "/nibl_icon.png",
      start: "Mar 2026",
      end: "Aug 2026",
      description: [
        "Developed and launched a production food delivery platform using Next.js 14, TypeScript, and Express.js, structured as a multi-application monorepo (consumer, driver, and admin web apps) deployed across Vercel and AWS.",
        "Engineered a RESTful Node.js backend with geolocation-based restaurant discovery via Haversine distance ranking, Stripe payment integration, and real-time GPS tracking across the order lifecycle.",
        "Built Python ETL pipelines with Playwright to ingest menu data from third-party restaurant sources into a normalized PostgreSQL schema.",
        "Designed a relational PostgreSQL schema with 15+ tables, using JSONB storage for item customizations.",
        "Built a real-time driver web app for location streaming and order workflows, with Zustand state management and SMS notifications on the consumer side.",
      ],
    },
    {
      company: "Global Key Advisors",
      href: "https://gkadvisors.com/",
      badges: [],
      location: "Remote",
      title: "Software Engineer Intern",
      logoUrl: "/logos/global-key-advisors.png",
      start: "Sep 2025",
      end: "Apr 2026",
      description: [
        "Developed a Finance LLM pipeline using Python and Ollama to extract structured insights from large SEC filings, generating analyst-ready tabular datasets.",
        "Automated company-scoring workflows by evaluating firms across 10 quantitative categories to support investment modeling and due-diligence processes.",
        "Built data-processing scripts to clean, transform, and export outputs into CSVs for downstream analytics.",
      ],
    },
    {
      company: "BetaNYC",
      badges: [],
      href: "https://www.beta.nyc/",
      location: "New York, NY",
      title: "Data Analyst Intern",
      logoUrl: "/logos/betanyc.png",
      start: "Jan 2021",
      end: "Apr 2021",
      description: [
        "Collected and validated 400+ civic infrastructure data points per day using OpenStreetMap, Overpass API, and geospatial survey tools to map assets across Brooklyn CD1.",
        "Designed an open-source data collection methodology and playbook adopted by 15–20 partner organizations, standardizing validation workflows for civic-tech initiatives.",
        "Led a multi-organization workshop to train stakeholders on participatory mapping and spatial data collection techniques.",
      ],
    },
    {
      company: "Koe Koe Tech",
      href: "https://www.linkedin.com/company/koekoetech/",
      badges: [],
      location: "Yangon, Myanmar",
      title: "Strategic Research Analyst Intern",
      logoUrl: "/logos/koe-koe-tech.jpg",
      start: "Mar 2020",
      end: "Jun 2020",
      description: [
        "Performed due diligence on 10+ organizations weekly, analyzing revenue models, capital capacity, and operational stability to identify high-value grant and partnership opportunities.",
        "Applied a custom scoring framework to evaluate funding sources, driving a 30% expansion of the funding pipeline and achieving a 40% qualification rate.",
        "Analyzed and refined 5-10 grant proposals per week, increasing approval likelihood through data-driven recommendations and competitive insight.",
      ],
    }
  ],
  education: [
    {
      school: "Columbia University in the City of New York",
      href: "https://www.columbia.edu/",
      degree: "Bachelor of Arts in Computer Science",
      logoUrl: "/columbia.png",
      start: "2024",
      end: "Dec 2026 (expected)",
    },
    {
      school: "Borough of Manhattan Community College",
      href: "https://www.bmcc.cuny.edu/",
      degree: "Associate of Science in Computer Science",
      logoUrl: "/logos/bmcc.jpg",
      start: "2022",
      end: "2023",
    }
  ],
  projects: [
    {
      title: "NiBL",
      href: "https://nibl.food",
      dates: "Mar 2026 - Aug 2026",
      active: true,
      description:
        "NiBL is a restaurant-focused food delivery startup in NYC. I built the production stack as a multi-application monorepo with Next.js 14, TypeScript, and Express.js, deployed on Vercel and AWS. The RESTful Node.js backend ranks nearby restaurants by Haversine distance, takes payments through Stripe, and tracks drivers by GPS in real time. Python ETL pipelines using Playwright migrated 200+ menu items into a normalized PostgreSQL database with 15+ tables, using JSONB for item customizations. I also built the real-time driver web app, Zustand state management, and SMS notifications.",
      technologies: [
        "Next.js 14",
        "TypeScript",
        "Express.js",
        "Node.js",
        "PostgreSQL",
        "Python",
        "Playwright",
        "Stripe",
        "Zustand",
        "Vercel",
        "AWS",
      ],
      links: [
        {
          type: "Website",
          href: "https://nibl.food",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/nibl_icon.png",
    },
    {
      title: "khantfilms",
      href: "https://www.khantfilms.com/",
      dates: "Feb 2026",
      active: true,
      description:
        "This is the freelance  videography portfolio website for a professional videographer. We worked closely to pick the right design and features to showcase his work and services. I built with Next.js and TailwindCSS while using CapCut to edit the main video on the homepage. We then finalized photos and videos for each portfolio section and hosted it on Vercel.",
      technologies: [
        "Claude Code",
        "Next.js",
        "TailwindCSS",
        "Node.js",
        "Express",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.khantfilms.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/khantfilms.jpg",
    },
    {
      title: "NYC 311-Property Insights Web App",
      href: "https://github.com/kyawkhaungml/NYC-311-Property-Insights-Web-App/tree/2773fc53342c6d466f4dfa50d96398e2af8053e7/webserver",
      dates: "Oct 2025 - Dec 2025",
      active: true,
      description:
        "My colleague and I built this project because we were curious about how city complaints and neighborhood conditions actually affect real estate value in NYC. Instead of just analyzing a static dataset, we wanted to create something interactive — a system where we could store, process, and explore both 311 complaints and property sales in one place. So we designed a full-stack platform using SQL, Python, and Flask that lets us analyze trends, compare neighborhoods, and visualize how complaint volume correlates with housing prices. ",
      technologies: [
        "Flask",
        "Python",
        "PostgreSQL",
        "Google Cloud",
      ],
      links: [
        /*{
          type: "Website",
          href: "https://chatcollect.com",
          icon: <Icons.globe className="size-3" />,
        },*/
        {
          type: "Source",
          href: "https://github.com/kyawkhaungml/NYC-311-Property-Insights-Web-App/tree/2773fc53342c6d466f4dfa50d96398e2af8053e7/webserver",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/NYC_PROPERTY.png",
    },
    {
      title: "Bank Loan Analysis & Prediction Model",
      href: "https://github.com/kyawkhaungml/BankloanDB/tree/main",
      dates: "Jan 2026",
      active: true,
      description:
        "As someone with interest in finance and personal banking, I wanted to explore how machine learning could help predict loan approvals based on customer data. I gathered a dataset of bank customers, cleaned and preprocessed the data using Pandas, and then built classification models with scikit-learn to predict whether a loan would be approved or denied. I evaluated different algorithms, tuned hyperparameters, and visualized the results to understand which factors most influenced loan decisions. This project helped me apply data science techniques to a real-world financial problem while deepening my understanding of ML workflows.",
      technologies: [
        "SQL",
        "Docker",
        "PostgreSQL",
        "Python",
        "Tableau",
        "Excel",
      ],
      links: [
        /*{
          type: "Website",
          href: "https://magicui.design",
          icon: <Icons.globe className="size-3" />,
        },*/
        {
          type: "Source",
          href: "https://github.com/kyawkhaungml/BankloanDB/tree/main",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/bank_loan.png",
    },
    {
      title: "NYC Restaurant Scoring Model",
      href: "https://github.com/kyawkhaungml/NYC-Restaurant-Scoring-Model.git",
      description:
        "As part of building a data-driven restaurant discovery startup, I wanted to understand which restaurants in NYC's East Village were genuinely buzzing — not just highly rated, but actively talked about across multiple platforms. I built a multi-source data pipeline in Python that pulls restaurant data from Google Places, Yelp, and Reddit, then combines them into a single composite buzz score using weighted, normalized signals. The score factors in ratings, review volume, and organic community mentions. I also built an interactive Plotly dashboard in a Jupyter notebook to visualize the rankings, rating vs. popularity breakdowns, and price tier analysis — designed to be shared with the team and presented to potential investors as a clean, code-free HTML report.",    
      dates: "Mar 2026",
      active: true,
      technologies: [
        "Claude Code",
        "Python",
        "Google Cloud",
        "Reddit PRAW",
        "Yelp Fusion API",
        "Google Places API",
        "Plotly",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/kyawkhaungml/NYC-Restaurant-Scoring-Model.git",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/restaurant-scoring.png",
   }
    
  ],
} as const;