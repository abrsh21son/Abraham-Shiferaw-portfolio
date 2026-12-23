// Site content for Abraham Shiferaw's portfolio.

export const profile = {
  name: "Abraham Shiferaw",
  title: "Software Engineer",
  location: "Ethiopia",
  timeZone: "Africa/Addis_Ababa",
  timeZoneLabel: "EAT",
  email: "abrisingrock17@gmail.com",
  phone: "+251 98 548 6416",
  phoneHref: "tel:+251985486416",
  whatsapp: "https://wa.me/251985486416",
  github: "https://github.com/abrsh21son",
  linkedin: "https://www.linkedin.com/in/abrahamshiferaw",
  // Drop a PDF at /public/abraham-shiferaw-cv.pdf and set resume to that path to re-enable the résumé link.
  resume: "/abraham-shiferaw-cv.pdf",
}

/**
 * Each project picks one of the preview layouts in <ProjectVisual/> and supplies its own content:
 * dashboard (cards + chart), flow (pipeline + log), chat (prompt + answer), list (rows + bars), map.
 */
export type ProjectPreview =
  | { layout: "dashboard"; label: string; title: string; chip: string; cards: [string, string][]; chart: string }
  | { layout: "flow"; label: string; flow: [string, string, string]; logs: [string, string, string][]; headline: string; caption: string }
  | { layout: "chat"; label: string; prompt: string; answerLabel: string; answer: string; highlight: string; pills: string[] }
  | { layout: "list"; label: string; title: string; meta: string; rows: [string, number, string][]; status: string; statusNote: string }
  | { layout: "map"; label: string; cardLabel: string; cardTitle: string; cardMeta: string; footer: string }

export type Project = {
  name: string
  type: string
  number: string
  description: string
  metric: string
  tags: string[]
  visual: ProjectPreview
  /** lucide icon shown in the preview badge */
  icon: "GraduationCap" | "FolderLock" | "Video" | "Scale" | "Users" | "Plane" | "Store" | "ChartColumn"
  /** Three key features shown on the preview */
  highlights: [string, string, string]
  detail: string
  role: string
  url?: string
}

export const projects: Project[] = [
  {
    name: "RTCS — Road Traffic Control System",
    icon: "ChartColumn",
    highlights: ["Real-time monitoring", "Reporting", "Data optimization"],
    type: "Fullstack",
    number: "01",
    description: "A national-level traffic management platform with live monitoring and reporting.",
    metric: "2nd-best final-year project",
    tags: ["Django", "Node.js", "PostgreSQL", "REST APIs", "React"],
    visual: { layout: "dashboard", label: "rtcs / monitoring", title: "Live traffic overview", chip: "All corridors　⌄", cards: [["Flow", "Monitored"], ["Incidents", "Reported"], ["Signals", "Optimized"]], chart: "Corridor activity" },
    detail: "A full-stack system addressing real-world traffic management challenges in Ethiopia, combining real-time traffic monitoring, reporting features, and data-driven solutions for urban traffic. Recognized as the second-best final-year project in the Faculty of Computing.",
    role: "Led the project end to end: scalable full-stack architecture, real-time monitoring, secure backend services, RESTful APIs, PostgreSQL-backed traffic data optimization, and responsive user interfaces for decision-making.",
  },
  {
    name: "BrainBiteLMS",
    icon: "GraduationCap",
    highlights: ["Personalized courses", "Supabase Auth + RLS", "Vercel + Render"],
    type: "AI Platform",
    number: "02",
    description: "An AI learning platform that generates personalized courses per learner.",
    metric: "Groq · LLaMA 3.1",
    tags: ["Nuxt 3", "NestJS", "Supabase", "Groq API", "LLaMA 3.1"],
    visual: { layout: "chat", label: "brainbite / tutor", prompt: "Build me a course on backend systems at my level", answerLabel: "GENERATED · PERSONALIZED", answer: "A course path tailored to each learner's level and goals, generated with", highlight: "LLaMA 3.1", pills: ["↗ Modules", "↗ Quizzes", "↗ Progress"] },
    detail: "A full-stack AI learning platform that generates personalized courses based on each learner's level and goals, with Groq API (LLaMA 3.1 8B) for content generation, Supabase Auth and RLS for data security, deployed on Vercel and Render.",
    role: "Built the AI course-generation pipeline (Groq / LLaMA 3.1), the NestJS backend, and the Nuxt 3 frontend, securing learner data with Supabase Auth and row-level security.",
  },
  {
    name: "GreenPill Learning & Training Platform",
    icon: "Users",
    highlights: ["User management", "Content organization", "Telegram bot"],
    type: "Fullstack",
    number: "03",
    description: "An LMS mini application delivered as an Efuye Gela internship project.",
    metric: "@GreenPill_LMS_bot",
    tags: ["Next.js", "Telegram mini app", "Prisma", "PostgreSQL", "Tailwind CSS"],
    visual: { layout: "list", label: "greenpill / training", title: "PROGRAM · TRAINING TRACK", meta: "MODULES", rows: [["Learners", 82, "Active"], ["Modules", 61, "Published"], ["Assessments", 43, "Graded"]], status: "✓ training program live", statusNote: "bot online" },
    detail: "A Learning Management System mini application built during an internship at Efuye Gela Technology, Events & Consultancy, supporting the GreenPill training program with digital learning features and a Telegram bot at @GreenPill_LMS_bot.",
    role: "Developed the Next.js mini app and its backend services: user management, learning content organization, and interactive platform functionality.",
  },
  {
    name: "TextShield API",
    icon: "Scale",
    highlights: ["Toxicity detection", "API key management", "Admin analytics"],
    type: "AI & Backend",
    number: "04",
    description: "An AI-powered text moderation API for toxic-language detection.",
    metric: "AI moderation",
    tags: ["Python", "LLM moderation", "REST APIs", "Dashboards"],
    visual: { layout: "dashboard", label: "textshield / moderation", title: "Moderation overview", chip: "This week　⌄", cards: [["Toxicity", "Detected"], ["API keys", "Managed"], ["Usage", "Tracked"]], chart: "Moderation volume" },
    detail: "An AI-powered text moderation API that detects toxic, offensive, and profane language, with user dashboards, API key management, usage tracking, and admin analytics.",
    role: "Built the moderation API and its supporting services, plus the dashboards for key management, usage tracking, and admin analytics.",
  },
  {
    name: "Dev-genie",
    icon: "ChartColumn",
    highlights: ["Stack presets", "Architecture config", "One-click ZIP"],
    type: "AI Tooling",
    number: "05",
    description: "A web + AI scaffolding tool that generates production-ready projects.",
    metric: "dev-genie-five.vercel.app",
    tags: ["Next.js", "AI scaffolding", "Code generation", "ZIP export"],
    url: "https://dev-genie-five.vercel.app/",
    visual: { layout: "flow", label: "dev-genie / scaffold", flow: ["Describe", "Configure", "Download"], logs: [["00:00:04", "project zip ready", "Download"], ["00:00:02", "architecture selected", "Configure"], ["00:00:00", "stack described", "Describe"]], headline: "Generated", caption: "stack · architecture · code · zip" },
    detail: "A web and AI-based automated project scaffolding tool that generates production-ready code structures in seconds: describe your stack, configure your architecture, and download a complete project as a ZIP file — no account required.",
    role: "Built the scaffolding engine and AI-assisted generation flow, from stack description through architecture configuration to one-click ZIP download.",
  },
  {
    name: "MAS Gebeya",
    icon: "Store",
    highlights: ["Cars & vehicles", "Property & land", "Machinery"],
    type: "Fullstack",
    number: "06",
    description: "A localized Ethiopian marketplace for buying and renting assets.",
    metric: "mas-gebeya.vercel.app",
    tags: ["Next.js", "Node.js", "Express.js", "PostgreSQL"],
    url: "https://mas-gebeya.vercel.app/",
    visual: { layout: "dashboard", label: "mas gebeya / listings", title: "Marketplace listings", chip: "All categories　⌄", cards: [["Cars", "For sale"], ["Property", "For rent"], ["Land", "For sale"]], chart: "Listing activity" },
    detail: "A web-based marketplace for buying and renting cars, properties, lands, and machines in Ethiopia — a modern, localized, and secure platform for individuals and businesses to browse, post, and negotiate deals within an Ethiopian context.",
    role: "Full-stack development of listings, search, and negotiation flows with localized categories and secure posting.",
  },
  {
    name: "Nailwing Mobile Application",
    icon: "Plane",
    highlights: ["Transit matching", "Networking", "Travel experience"],
    type: "Mobile",
    number: "07",
    description: "A Flutter app connecting travelers during flight transit and waits.",
    metric: "Flutter application",
    tags: ["Flutter", "Dart", "REST APIs"],
    visual: { layout: "flow", label: "nailwing / transit", flow: ["Transit", "Connect", "Network"], logs: [["21:14", "shared interests matched", "network"], ["21:09", "waiting period detected", "transit"], ["21:02", "flight transit started", "flight"]], headline: "Matched", caption: "transit · waiting · interests · networking" },
    detail: "A Flutter-based mobile application that connects travelers with similar interests during flight transit and waiting periods, creating networking opportunities and improving travel experiences.",
    role: "Developed the Flutter app and the matching logic that pairs travelers by transit periods and shared interests.",
  },
  {
    name: "National ID Processor System",
    icon: "FolderLock",
    highlights: ["PDF intake", "Automated processing", "Print-ready output"],
    type: "Automation",
    number: "08",
    description: "Automated conversion of National ID PDFs into print-ready cards.",
    metric: "PDF → laminated card",
    tags: ["Automation", "PDF processing", "Image pipelines"],
    visual: { layout: "list", label: "id processor / pipeline", title: "BATCH · ID DOCUMENTS", meta: "3 STAGES", rows: [["PDF intake", 82, "Parsed"], ["Card render", 61, "Aligned"], ["Print output", 43, "Laminated"]], status: "✓ print-ready cards", statusNote: "batch complete" },
    detail: "An automated ID card processing system that converts National ID PDF documents into print-ready laminated cards.",
    role: "Built the end-to-end processing pipeline, from PDF intake through rendering to print-ready output.",
  },
]

export const skills = [
  { title: "Backend", items: [["Django", "Python APIs"], ["Node.js", "Server-side"], ["Express.js", "REST APIs"], ["Nest.js", "Modular APIs"], ["REST APIs", "Design"], ["GraphQL", "APIs"]] },
  { title: "Frontend", items: [["React.js", "UI"], ["Next.js", "Web apps"], ["Nuxt 3", "Vue apps"], ["Tailwind CSS", "Styling"], ["Bootstrap", "UI"], ["Component-based", "Architecture"]] },
  { title: "AI & automation", items: [["LLM integration", "Groq · LLaMA 3.1"], ["Prompt engineering", "Design"], ["RAG", "Retrieval"], ["Model evaluation", "LLM QA"], ["Hugging Face", "ML serving"], ["AI moderation", "TextShield"]] },
  { title: "Languages", items: [["Python", "Primary"], ["JavaScript", "Primary"], ["TypeScript", "Typed code"], ["C++", "Systems"], ["Java", "OOP"], ["Dart", "Flutter"], ["SQL", "Queries"]] },
  { title: "Tools & data", items: [["PostgreSQL", "Relational"], ["Prisma", "ORM"], ["Docker", "Containers"], ["Git · GitHub", "Version control"], ["CI/CD", "Delivery"], ["Agile", "Process"]] },
  { title: "Engineering practice", items: [["System design", "Architecture"], ["Detailed design", "Specs"], ["Testing", "QA"], ["Deployment", "Ops"], ["Leadership", "Soft skills"], ["Problem solving", "Approach"]] },
]

export const learning = ["Cloud computing", "Advanced ML systems", "Large-scale LLM evaluation"]
export const stackMarquee = ["Python", "TypeScript", "Django", "Node.js", "NestJS", "PostgreSQL", "React", "Next.js", "Docker", "Groq API"]
export const practiceMarquee = ["System design", "REST APIs", "LLM evaluation", "Prompt engineering", "Testing & QA", "Agile delivery"]

export const experience = [
  { company: "Revolvo", role: "AI Evaluation & Code Reviewer", date: "07/2026 – 09/2026", location: "Remote, United States", bullets: ["Developed and refined LLM-generated 3D games and scenes using primitive-based modeling, assets, animation, motion, and UI design.", "Created rubrics, evaluated and labeled AI-generated outputs, and improved 3D projects on visual quality, realism, and scene composition.", "Ranked among the top 3 weekend performers."], tags: ["LLM evaluation", "3D scenes", "Rubrics", "AI labeling"] },
  { company: "AfterQuery Experts", role: "Artificial Intelligence Engineer / AI Trainer / Data Annotator", date: "04/2026 – 09/2026", location: "Remote", bullets: ["Reviewed, evaluated, and labeled AI-generated responses to improve accuracy, relevance, reasoning, and instruction following.", "Created and refined training data, identified model errors, and provided structured feedback to improve AI performance.", "Worked on LLM evaluation, prompt quality, data annotation, response ranking, and AI output validation.", "Maintained high consistency and quality standards across large-scale tasks."], tags: ["LLM evaluation", "Prompt quality", "Data annotation", "Response ranking"] },
  { company: "Efuye Gela Technology, Events & Consultancy", role: "Software Engineer", date: "03/2025 – 07/2025", location: "Addis Ababa, Ethiopia", bullets: ["Created a responsive Telegram mini app with Next.js for a consistent experience across devices.", "Built scalable backend services with Node.js, Prisma, and PostgreSQL, improving database performance and data processing efficiency.", "Designed modern interfaces with Tailwind CSS and implemented testing and debugging workflows.", "Delivered software reliably in Agile teams using Git/GitHub, including the GreenPill LMS internship project."], tags: ["Next.js", "Node.js", "Prisma", "PostgreSQL", "Tailwind CSS", "Telegram mini app"] },
  { company: "Amhara Police Commission", role: "Full-Stack Software Engineer", date: "11/2025 – 06/2026", location: "Bahir Dar, Ethiopia", bullets: ["Led the Road Traffic Control System (RTCS), a national-level project addressing real-world traffic management challenges in Ethiopia.", "Delivered a scalable full-stack system with real-time traffic monitoring, secure backend services, RESTful APIs, database optimization, and responsive UIs.", "Developed backend services and REST APIs with Django and Node.js, integrating PostgreSQL for data-driven traffic management.", "Project recognized as the second-best final-year project in the Faculty of Computing."], tags: ["Django", "Node.js", "PostgreSQL", "REST APIs", "Real-time monitoring"] },
]

export type EducationEntry = { degree: string; school: string; location: string; date: string; note: string; kind: "degree" | "program"; highlights: string[] }

export const education: EducationEntry[] = [
  { degree: "B.Sc. Software Engineering", school: "Bahir Dar University", location: "Bahir Dar, Ethiopia", date: "05/2022 – 06/2026", note: "3.84/4.00 GPA — award-recognized Road Traffic Control System as the final-year project.", kind: "degree", highlights: ["Software architecture", "System & detailed design", "Testing & QA", "Deployment"] },
  { degree: "Data Science and AI Fundamentals", school: "Matsuo-Iwasawa Laboratory, The University of Tokyo", location: "Tokyo, Japan", date: "Online program", note: "Graduate-level foundations across data science and artificial intelligence.", kind: "program", highlights: ["Data science", "AI fundamentals", "Research methods"] },
  { degree: "Foundations of Artificial Intelligence", school: "YEEAP — Florida University Southeast / Placid Solutions", location: "United States", date: "Online program", note: "Collaborative foundations track covering core AI concepts and applied machine learning.", kind: "program", highlights: ["AI concepts", "Applied ML", "Model evaluation"] },
]

export const interests = ["Backend engineering", "AI & LLM systems", "Traffic & civic tech", "Cloud computing", "Software architecture"]

export const languages = [["Amharic", "Native"], ["English", "Professional"]]
