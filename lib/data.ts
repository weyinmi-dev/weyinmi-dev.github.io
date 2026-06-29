export const TITLES = [
  "Lead Software Engineer",
  ".NET Architect",
  "AI Engineer",
  "Distributed Systems Builder",
  "Cloud Architect",
];

export const WORDS = ["Architect", "Engineer", "Innovate"];

export const METRICS = [
  { big: "6", suffix: "+", label: "Years building enterprise systems" },
  { big: "50", suffix: "+", label: "Algorithmic trading systems shipped" },
  {
    big: "40",
    suffix: "%",
    label: "Performance gains delivered on legacy platforms",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  when: string;
  filled: boolean;
  desc: string;
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "(Full-Stack) Software Engineer",
    company: "Melios Ltd",
    when: "Nov 2024 — Present · Ikoyi, Lagos",
    filled: true,
    desc: "Lead architecture, development, and deployment of enterprise-grade platforms serving business-critical operations. Refactored a legacy Risk Evaluation & Reporting Platform, cutting response times by ~40%, modernized ASP.NET MVC, Web API, React and Blazor frontends, and own release pipelines on Azure DevOps while mentoring engineers and setting standards.",
  },
  {
    role: "Backend Engineer · .NET / Payments",
    company: "Harmonics Technology",
    when: "Jul — Nov 2024 · Remote",
    filled: false,
    desc: "Led code reviews and enforced standards across a large-scale payment service library potentially impacting 1M+ users, and contributed to the widely-used Mono API library — refactoring for efficiency and reliability in financial applications.",
  },
  {
    role: "Software Engineer",
    company: "Decagon Institute",
    when: "Oct 2023 — Apr 2024 · Lagos",
    filled: false,
    desc: "Improved code quality and user engagement on an ASP.NET Core project, reducing page load time by 40%, and drove cross-functional collaboration and engineering best practices to tighten development cycles.",
  },
  {
    role: "Algorithmic Programmer & Research Analyst",
    company: "HyFEX Capital",
    when: "Jun 2020 — Dec 2022 · Ibadan",
    filled: false,
    desc: "Designed and optimized 50+ algorithmic trading systems for market analysis and automated execution, building high-performance financial algorithms using MQL4/MQL5 (C# related) with quantitative modeling and validating strategies against large volumes of market data.",
  },
];

export type Domain = {
  code: string;
  title: string;
  desc: string;
  tags: string[];
};

export const DOMAINS: Domain[] = [
  {
    code: "D-01",
    title: "Backend Engineering",
    desc: "High-performance services and APIs across the .NET stack, concept to production.",
    tags: ["C#", "ASP.NET Core", "EF Core", "Web API", "Blazor"],
  },
  {
    code: "D-02",
    title: "Cloud & DevOps",
    desc: "Cloud-native deployment, containers, and automated delivery pipelines.",
    tags: ["Azure", "AWS", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    code: "D-03",
    title: "Distributed Systems",
    desc: "Decoupled, event-driven services that stay fast and resilient under load.",
    tags: ["Microservices", "Event-Driven", "CQRS", "Redis", "Caching"],
  },
  {
    code: "D-04",
    title: "AI Engineering",
    desc: "LLM-powered features and agents, grounded with retrieval and orchestration.",
    tags: ["OpenAI", "Semantic Kernel", "RAG", "AI Agents", "n8n"],
  },
  {
    code: "D-05",
    title: "Frontend Engineering",
    desc: "Modern, typed interfaces that stay maintainable as products grow.",
    tags: ["React", "Next.js", "TypeScript", "Vue", "Tailwind"],
  },
  {
    code: "D-06",
    title: "Software Architecture",
    desc: "Clean, testable system design that holds up to change and scale.",
    tags: ["Clean Architecture", "SOLID", "TDD", "DDD", "System Design"],
  },
];

export const RESUME = "/Weyinmi-Madamedon-Software-Engineer-Resume.pdf";
