import type { Metadata } from "next"
import { profile, projects } from "@/data/portfolio"

/** Public URL of the deployed site (override with NEXT_PUBLIC_SITE_URL, e.g. for preview deployments). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://abraham-shiferaw.vercel.app").replace(/\/$/, "")

export const SITE_NAME = "Abraham Shiferaw"
export const DEFAULT_TITLE = "Abraham Shiferaw — Software Engineer | Backend, Full-Stack & AI"
export const DEFAULT_DESCRIPTION =
  "Abraham Shiferaw is a software engineer in Ethiopia with a 3.84/4.00 GPA, building scalable backend services, REST APIs, and full-stack applications with Python, JavaScript, TypeScript, and C++. Led the award-recognized Road Traffic Control System (RTCS) and works across Django, Node.js, NestJS, PostgreSQL, React, and Next.js, with LLM integration, RAG, and model evaluation."
export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "Abraham Shiferaw — Software Engineer, Backend, Full-Stack & AI" }

/** Search phrases people use to find this site (name spellings, role, employer, stack, projects). */
export const KEYWORDS = [
  "Abraham Shiferaw",
  "AbrahamShiferaw",
  "abrahamshiferaw",
  "Abraham Shiferaw software engineer",
  "Abraham Shiferaw backend engineer",
  "Abraham Shiferaw developer",
  "Abraham Shiferaw Ethiopia",
  "Abraham Shiferaw AI engineer",
  "Abraham Shiferaw Bahir Dar University",
  "software engineer Ethiopia",
  "backend engineer Ethiopia",
  "AI engineer Ethiopia",
  "AI trainer Ethiopia",
  "full-stack developer Ethiopia",
  "Python developer Ethiopia",
  "Django developer",
  "Node.js developer",
  "NestJS developer",
  "React developer Ethiopia",
  "Next.js developer",
  "remote backend engineer",
  "Road Traffic Control System",
  "RTCS Ethiopia",
  "BrainBiteLMS",
  "TextShield API",
  "Dev-genie",
  "MAS Gebeya",
  "Nailwing app",
  "Revolvo",
  "AfterQuery Experts",
  "Efuye Gela Technology",
  "Amhara Police Commission",
  "Bahir Dar University software engineering",
  "Abraham Shiferaw education",
  "University of Tokyo data science AI fundamentals",
  "Foundations of Artificial Intelligence YEEAP",
  ...new Set(projects.flatMap((p) => p.tags).filter((t) => /^[A-Z]/.test(t))),
].slice(0, 60)

/** Per-page metadata with canonical URL and matching Open Graph / Twitter tags. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} — ${SITE_NAME}`, description, url, images: [OG_IMAGE] },
    twitter: { title: `${title} — ${SITE_NAME}`, description, images: [OG_IMAGE.url] },
  }
}

/** schema.org graph: the person, their employer, university, and the website itself. */
export function structuredData() {
  const personId = `${SITE_URL}/#person`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Abraham Shiferaw",
        givenName: "Abraham",
        familyName: "Shiferaw",
        alternateName: ["Abraham Shiferaw", "Abrisingrock"],
        jobTitle: ["Software Engineer", "Backend Engineer", "Full-Stack Developer", "AI Engineer"],
        description: DEFAULT_DESCRIPTION,
        url: SITE_URL,
        image: `${SITE_URL}${OG_IMAGE.url}`,
        email: `mailto:${profile.email}`,
        telephone: profile.phoneHref.replace("tel:", ""),
        address: { "@type": "PostalAddress", addressCountry: "ET" },
        nationality: { "@type": "Country", name: "Ethiopia" },
        worksFor: { "@type": "Organization", name: "AfterQuery Experts", alternateName: "AfterQuery" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Bahir Dar University", address: { "@type": "PostalAddress", addressCountry: "ET" } },
        hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "B.Sc. in Software Engineering" },
        knowsAbout: [
          "Backend engineering", "Full-stack development", "AI engineering", "LLM evaluation", "Prompt engineering", "RAG",
          "System and software design", "Software testing", "Deployment", "REST APIs", "GraphQL",
          "Python", "JavaScript", "TypeScript", "C++", "Java", "Dart", "SQL",
          "Django", "Node.js", "Express.js", "NestJS", "React.js", "Next.js", "Nuxt 3",
          "PostgreSQL", "Prisma", "Supabase", "Tailwind CSS", "Docker", "Git", "CI/CD", "Agile",
        ],
        knowsLanguage: ["Amharic", "English"],
        sameAs: [profile.linkedin, profile.github].filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Abraham Shiferaw — Software Engineer",
        alternateName: ["Abraham Shiferaw", "Abraham Shiferaw Portfolio"],
        inLanguage: "en",
        author: { "@id": personId },
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: DEFAULT_TITLE,
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ],
  }
}
