// Featured projects, strongest backend work first.
// liveUrl: leave empty ("") when there is no working public demo; the card then shows Source Code only.
export type Project = {
  id: string;
  title: string;
  subtitle: string;
  tech: string[];
  github: string;
  liveUrl: string;
};

export const data: Project[] = [
  {
    id: "attendance-api",
    title: "Employee Attendance & Analytics API",
    subtitle:
      "Race-safe attendance API: compound unique index (duplicate punch-in returns 409), atomic punch-out, optimistic concurrency, append-only audit trail and index-only analytics pipelines.",
    tech: ["Python", "FastAPI", "MongoDB 7", "Pydantic"],
    github: "https://github.com/tramakrishna3012/hrone-assignment",
    liveUrl: "",
  },
  {
    id: "reconciliation-agent",
    title: "Offline Reconciliation Agent",
    subtitle:
      "Ingests CSV/JSON, embeds records, matches them by cosine similarity and returns auto-merge / suggest-merge / no-merge decisions through a /reconcile API, with optional local-LLM scoring.",
    tech: ["FastAPI", "FAISS", "sentence-transformers", "llama.cpp"],
    github: "https://github.com/tramakrishna3012/Reconciliation-AI",
    liveUrl: "",
  },
  {
    id: "keyflow",
    title: "KeyFlow",
    subtitle:
      "Local-first session recovery and clipboard sync with AES-256-GCM encryption, Postgres row-level security and GitHub Actions CI with SonarCloud; 110 Flutter tests and 12 backend test suites passing.",
    tech: ["Flutter", "Node.js", "Supabase", "Cloudflare Workers", "GitHub Actions"],
    github: "https://github.com/tramakrishna3012/KeyFlow",
    liveUrl: "https://keyflow.tramakrishna3012.workers.dev",
  },
  {
    id: "zomato-clone",
    title: "Food Delivery Platform (Zomato Clone)",
    subtitle:
      "20+ REST endpoints with mobile OTP + JWT auth, single-restaurant cart rule, coupon engine, GST pricing, two-step payment flow and order-status lifecycle, documented with Swagger.",
    tech: ["Django REST", "SimpleJWT", "PostgreSQL", "Vue 3"],
    github: "https://github.com/tramakrishna3012/Zomato-Clone",
    liveUrl: "https://zomato-clone-eight-mu.vercel.app/",
  },
  {
    id: "spotter",
    title: "Spotter – Weather-Aware Truck Routing",
    subtitle:
      "Full-stack routing app that scores routes against live weather, with an isolated domain layer, Docker and CI.",
    tech: ["React", "TypeScript", "Django REST", "Docker"],
    github: "https://github.com/tramakrishna3012/spotter-weather-truck-routing",
    liveUrl: "",
  },
];

