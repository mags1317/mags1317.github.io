interface LabeledItem {
  label: string;
  details: string;
}

export interface Experience {
  role: string;
  employer: string;
  dates: string;
  highlights: string[];
  projects: string[];
}

interface Resume {
  homepage: { headline: string; intro: string; tagline: string };
  name: string;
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
  delivery: 'Helped build two internal software products for an energy-sector client. One is live in production, and the other is nearing launch.',
};

const professionalSummary = "Technical Lead with over 10 years of software engineering experience, combining hands-on development, solution architecture, and technical leadership. I translate business needs into practical engineering solutions, guide teams through delivery, and design cloud-native applications with a focus on simplicity, maintainability, and business value.";
export const resume = {
  "homepage": {
    "headline": `${techMahindra.role} · ${techMahindra.headlineStack}`,
    "tagline": "Engineering beyond code.",
    "intro": professionalSummary
  },
  "name": "Miguel Ángel García Sepúlveda",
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
        "Contribute to application architecture and database design. Work with stakeholders to define features and turn them into backlog items, guide teammates through implementation, and build selected features directly.",
        "Apply spec-driven development, using Microsoft Copilot to draft user stories and acceptance criteria. Use GitHub Copilot for implementation and AI assistance to create automated tests.",
        "Implement Infrastructure as Code (IaC) using Terraform and develop real-time application updates with SignalR and event-driven development patterns.",
        "Stack: .NET, Azure, React, and Node.js for backend microservices."
      ],
      "projects": [
        "AI-Assisted Computer Vision Annotation Platform – Event-driven image processing, human-in-the-loop annotation workflows, proactive thumbnail generation, and real-time synchronization."
      ]
    },
    {
      "role": "Lead Software Engineer",
      "employer": "Tekzenit Mexico",
      "dates": "Dec 2017 – Sep 2025",
      "highlights": [
        "Became Lead Software Engineer after about two years at Tekzenit and held the role for the final six years.",
        "Led a team of two to three developers and a QA engineer, delivering projects from planning through release with Scrum.",
        "Designed the architecture and database for Automas, a vehicle loan application platform, and led its development.",
        "Led release meetings, presented change requests, executed release and rollback plans as needed, and communicated outcomes.",
        "Collaborated with clients to gather requirements, refine backlog items, and manage sprint backlogs.",
        "Automated CI/CD pipelines across 10+ projects, reducing deployment time and improving release reliability.",
        "Architected and developed REST APIs in .NET, integrated with Angular frontends and third-party services.",
        "Configured and managed Azure infrastructure: Functions, APIM, App Services, Key Vault, Redis, CDN, AD B2C.",
        "Built and maintained Angular, Razor, ReactJS frontends.",
        "Implemented automated testing: XUnit for .NET APIs and Cypress for Angular frontends (Automas).",
        "Applied Application Insights, SonarQube, and Snyk for monitoring, code quality, and security.",
        "Used product analytics across Automas and Tricolor.com to identify friction in user journeys and prioritize interactions that supported conversions.",
        "Implemented A/B testing campaigns to support data-informed product decisions.",
        "Supported Meta advertising campaigns by automating product catalog updates and lead-data integrations to inform campaign optimization.",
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
