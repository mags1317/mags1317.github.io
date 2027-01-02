interface LabeledItem {
  label: string;
  details: string;
}

export interface Experience {
  role: string;
  employer: string;
  dates: string;
  highlights: string[];
  projects: (string | { label: string; details: string; href: string })[];
  additional?: string[];
}

interface Resume {
  homepage: { headline: string; intro: string; tagline: string };
  name: string;
  location: string;
  highlights: { value: string; label: string }[];
  github: string;
  githubProfile: string;
  linkedin: string;
  summary: string;
  competencies: LabeledItem[];
  tools: LabeledItem[];
  experience: Experience[];
  education: string;
  languages: string[];
  certifications: LabeledItem[];
}

// These facts are shared by the homepage and the experience section.
const techMahindra = {
  role: 'Tech Lead',
  employer: 'Tech Mahindra',
  headlineStack: '.NET & Azure',
  delivery: 'Contributed to the architecture and delivery of two internal software products for an energy-sector client, with one already in production and the other nearing launch.',
};

const professionalSummary = "Technical Lead with 12+ years of software engineering experience, combining hands-on development, solution architecture, and technical leadership. I translate business needs into practical engineering solutions, guide teams through delivery, and design cloud-native applications with a focus on simplicity, maintainability, and business value.";
export const resume = {
  "homepage": {
    "headline": `${techMahindra.role} · ${techMahindra.headlineStack}`,
    "tagline": "Engineering beyond code.",
    "intro": professionalSummary
  },
  "name": "Miguel Ángel García Sepúlveda",
  "location": "Guadalajara, Mexico",
  "highlights": [
    { "value": "12+", "label": "Years in software engineering" },
    { "value": "6+", "label": "Years in technical leadership" },
    { "value": "10+", "label": "Projects with CI/CD automation" }
  ],
  "github": "https://github.com/mags1317/mags1317",
  "githubProfile": "https://github.com/mags1317",
  "linkedin": "https://www.linkedin.com/in/miguel-garcia-info/",
  "summary": professionalSummary,
  "competencies": [
    {
      "label": "Backend & Architecture",
      "details": ".NET Core, C#, ASP.NET, Web API, DDD, CQRS, SOLID Principles, SignalR, event-driven development, XUnit (automated testing)"
    },
    {
      "label": "Frontend",
      "details": "Angular, ReactJS, Razor, SCSS, Cypress (frontend automated testing)"
    },
    {
      "label": "Cloud & DevOps",
      "details": "Azure Functions, App Service, API Management, Azure Key Vault, Data Factory, Redis, Infrastructure as Code (Terraform), CI/CD, Docker, GitHub, Azure DevOps"
    },
    {
      "label": "Data & Storage",
      "details": "MS SQL Server, MySQL, PostgreSQL, Entity Framework, Dapper, LINQ"
    },
    {
      "label": "AI-Assisted Software Engineering & Automation",
      "details": "GitHub Copilot, Spec-Driven Development, AI-assisted automated testing, LLM integration, n8n, Supabase, Workflow Automation"
    },
    {
      "label": "Security & Governance",
      "details": "OAuth2, JWT, Azure AD B2C, API Gateway, Identity Management"
    },
    {
      "label": "Code Quality & Observability",
      "details": "Application Insights, SonarQube, Snyk"
    },
    {
      "label": "Product Analytics & Experimentation",
      "details": "User behavior analysis, conversion optimization, A/B testing, marketing automation"
    },
    {
      "label": "Collaboration",
      "details": "Agile/Scrum, Backlog Management, Team Leadership, Mentorship"
    }
  ],
  "tools": [
    {
      "label": "IDEs & Editors",
      "details": "Visual Studio, VS Code, Cursor"
    },
    {
      "label": "Testing & APIs",
      "details": "Postman"
    },
    {
      "label": "Data & Analytics",
      "details": "Power BI"
    },
    {
      "label": "Collaboration & Project Management",
      "details": "Jira, Azure Boards, Notion, Slack, MS Teams, Figma"
    },
    {
      "label": "Version Control & Deployment",
      "details": "GitKraken, Docker, FileZilla, PowerShell"
    }
  ],
  "experience": [
    {
      "role": techMahindra.role,
      "employer": techMahindra.employer,
      "dates": "Oct 2025 – Present",
      "highlights": [
        techMahindra.delivery,
        "Guide teammates through delivery, collaborating with stakeholders on feature definition and backlog refinement, contributing to architecture and database design, and implementing selected features hands-on.",
        "Designed proactive thumbnail generation and introduced real-time synchronization through SignalR for an AI-assisted image annotation platform.",
        "Apply spec-driven development, using Microsoft Copilot to draft user stories and acceptance criteria. Use GitHub Copilot for implementation and AI assistance to create automated tests.",
        "Implement Infrastructure as Code (IaC) using Terraform and event-driven development patterns.",
        "Stack: .NET, Azure, React, and Node.js for backend microservices."
      ],
      "projects": [
        { "label": "AI-Assisted Computer Vision Annotation Platform", "details": "Event-driven image processing and human-in-the-loop annotation workflows.", "href": "/projects/computer-vision/" }
      ]
    },
    {
      "role": "Lead Software Engineer",
      "employer": "Tekzenit Mexico",
      "dates": "Dec 2017 – Sep 2025",
      "highlights": [
        "Led a team of two to three developers and a QA engineer for the final six years, delivering software from planning through release with Scrum after progressing to Lead Software Engineer.",
        "Designed the architecture and database for Automas, a vehicle loan application platform, and led its development.",
        "Automated CI/CD pipelines across 10+ projects, reducing deployment time and improving release reliability.",
        "Used product analytics across Automas and Tricolor.com to identify user journey friction; implemented A/B testing to inform product decisions.",
        "Automated product catalog updates and lead-data integrations for Meta advertising campaigns, supporting campaign optimization."
      ],
      "additional": [
        "Led releases, presented change requests, executed release and rollback plans, and communicated outcomes; collaborated with clients on requirements and sprint backlogs.",
        "Architected REST APIs in .NET and built Angular, Razor and ReactJS frontends integrated with third-party services.",
        "Managed Azure infrastructure (Functions, APIM, App Services, Key Vault, Redis, CDN, AD B2C); implemented xUnit and Cypress tests for Automas.",
        "Applied Application Insights, SonarQube and Snyk for monitoring, quality and security.",
        "Developed Tricolor.Brain (n8n + Supabase), an AI-driven chat platform delivering real-time business insights."
      ],
      "projects": [
        "Tricolor.com – Multi-tenant vehicle sales website (ASP.NET Core, Razor, Serilog, Cypress).",
        "G360 – Vehicle management system (Angular + .NET Core).",
        "Supply Chain – Administrative system (ASP.NET, DevExpress).",
        "Ganas Sites (2018–2021) – Multi-tenant platform for Tricolor, Ganas, GanasYa, RideNow (Laravel, SCSS).",
        "Authentication API – Unified authentication service (ASP.NET Core).",
        "Customer Check-In App – Migrated ReactJS to Angular.",
        "Automas – Vehicle credit application and management platform (Angular + .NET Core, Cypress, XUnit)."
      ]
    },
    {
      "role": "Full Stack Developer",
      "employer": "Accend / Enlace Fiscal",
      "dates": "Jan 2016 – Dec 2017",
      "highlights": [
        "Designed and developed web systems and APIs for CFDI validation and emission, modernizing client tax compliance.",
        "Built CFDI Ninja, a system and documented API for tax validation aligned with SAT catalogs (CFDI 3.3).",
        "Enhanced Enlace Fiscal APIs for CFDI version 3.3 issuance.",
        "Stack: Laravel, MySQL, Python, AWS (Lambda, S3, EC2, API Gateway, Aurora), JavaScript, CSS."
      ],
      "projects": []
    },
    {
      "role": "Software Developer",
      "employer": "CORB",
      "dates": "Jan 2014 – Dec 2015",
      "highlights": [
        "Developed web applications and e-commerce platforms using WordPress, Laravel, ReactJS, AngularJS, PHP, MySQL.",
        "Key Projects: Uranta (clothing store), Kimanta (real estate social network), Canadian School Website, Goth (polling project).",
        "Delivered end-to-end projects including database design, frontend development, and deployments."
      ],
      "projects": []
    }
  ],
  "education": "UdG Campus CUCEI – Degree in Informatics (2012–2016)",
  "languages": [
    "Spanish: Native",
    "English: Fluent (professional proficiency)"
  ],
  "certifications": [
    {
      "label": "DeepLearning.AI",
      "details": "MCP Server (September 2025)"
    },
    {
      "label": "SoloLearn",
      "details": "AI & Data (Generative AI, Data Analytics, Prompt Engineering); Social Media Marketing"
    },
    {
      "label": "Microsoft Learn",
      "details": "AI Fundamentals, GitHub Copilot, Tailoring Trainings with AI"
    }
  ]
} satisfies Resume;
