// Featured projects, newest and strongest first.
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
    id: "keyflow",
    title: "KeyFlow",
    subtitle:
      "Cross-platform session recovery and real-time multi-device clipboard sync with a local-first privacy design.",
    tech: ["Flutter", "Node.js", "PostgreSQL", "Cloudflare Workers", "CI/CD"],
    github: "https://github.com/tramakrishna3012/KeyFlow",
    liveUrl: "https://keyflow.tramakrishna3012.workers.dev",
  },
  {
    id: "spotter",
    title: "Spotter – Weather-Aware Truck Routing",
    subtitle:
      "Full-stack routing app that scores routes against live weather, with an isolated domain layer, Docker and CI.",
    tech: ["React", "TypeScript", "MapLibre GL", "Django REST", "Docker"],
    github: "https://github.com/tramakrishna3012/spotter-weather-truck-routing",
    liveUrl: "",
  },
  {
    id: "attendance-api",
    title: "Employee Attendance & Analytics API",
    subtitle:
      "Attendance tracking, manual regularization with an append-only audit trail, and MongoDB aggregation analytics.",
    tech: ["FastAPI", "MongoDB", "Python", "Pydantic"],
    github: "https://github.com/tramakrishna3012/hrone-assignment",
    liveUrl: "",
  },
  {
    id: "reconciliation-agent",
    title: "Offline Reconciliation Agent",
    subtitle:
      "Offline-first record matching using sentence embeddings, FAISS similarity search and optional local-LLM scoring.",
    tech: ["FastAPI", "FAISS", "Sentence-Transformers", "llama.cpp"],
    github: "https://github.com/tramakrishna3012/Reconciliation-AI",
    liveUrl: "",
  },
  {
    id: "zomato-clone",
    title: "Zomato Clone",
    subtitle:
      "Food-delivery web app with restaurant discovery, cart and orders, JWT auth and a documented REST API.",
    tech: ["Django REST", "Vue 3", "Pinia", "PostgreSQL"],
    github: "https://github.com/tramakrishna3012/Zomato-Clone",
    liveUrl: "https://zomato-clone-eight-mu.vercel.app/",
  },
  {
    id: "jarvis",
    title: "JARVIS – AI Job Application Platform",
    subtitle:
      "Discovers jobs, tailors resumes with LLMs and tracks applications and referrals end to end.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "LLMs"],
    github: "https://github.com/tramakrishna3012/JARVIS",
    liveUrl: "https://jarvis-nine-rose.vercel.app/",
  },
  {
    id: "healthcare-chatbot",
    title: "Swasthya Sampark – Healthcare Chatbot",
    subtitle:
      "NLP chatbot that answers health queries and supports appointment booking.",
    tech: ["Python", "NLP", "Machine Learning"],
    github: "https://github.com/tramakrishna3012/Healthcare_Chatbot",
    liveUrl: "",
  },
  {
    id: "hate-speech",
    title: "Hate Speech Detection",
    subtitle: "Transformer-based NLP classifier that flags hateful and offensive text.",
    tech: ["Python", "NLP", "Transformers", "Streamlit"],
    github: "https://github.com/tramakrishna3012/Hate-Speech-Detection",
    liveUrl: "",
  },
  {
    id: "multiple-disease",
    title: "Multiple Disease Prediction",
    subtitle: "ML models that predict diabetes, heart, Parkinson's and liver disease risk from clinical inputs.",
    tech: ["Python", "scikit-learn", "Streamlit"],
    github: "https://github.com/tramakrishna3012/Multiple_Disease_Prediction_System",
    liveUrl: "",
  },
];
