type Role = {
  title: string;
  org: string;
  dates: string;
  points: string[];
};

const roles: Role[] = [
  {
    title: "Full Stack Software Developer",
    org: "InfotechLaunch | Remote, full-time",
    dates: "Sep 2026 – Present",
    points: [
      "Work on AutoSocial, an AI marketing-automation platform for real estate (voice agents, reverse-prospecting, AI media generation), across its NestJS API, Next.js frontend, BullMQ workers, Python AI service and PostgreSQL/Prisma (279 models).",
      "Ran an architecture and compliance audit of the platform's 7-service Turborepo monorepo and set up its GitHub branch-protection and merge workflow for the main and develop branches.",
      "Contributed to a hybrid multi-model AI video pipeline (LLM script, text-to-speech, short AI clips, FFmpeg) and worked on integrations with real-time voice agents (OpenAI Realtime, Retell AI), CRM, MLS gateway, payments and A2P 10DLC telephony.",
    ],
  },
  {
    title: "Freelance Full-Stack Engineer",
    org: "Self-employed | Remote",
    dates: "Nov 2025 – Sep 2026",
    points: [
      "Built and deployed 3+ production web applications for real estate and financial-services clients with Python (Flask, FastAPI) REST APIs, Next.js + Tailwind frontends and MySQL/MongoDB, deployed on OCI and BigRock.",
      "Designed authentication modules and database schemas, and owned the lifecycle from requirements to deployment and iteration.",
    ],
  },
  {
    title: "Project Management Intern",
    org: "Wyreflow Technologies | Remote",
    dates: "Apr 2026 – Jul 2026",
    points: [
      "Delivered 2 technical projects end to end and kept engineering milestones on schedule across development modules.",
    ],
  },
  {
    title: "Data Science Intern",
    org: "Personifwy | Remote",
    dates: "Jun 2023 – Aug 2023",
    points: [
      "Cleaned and analyzed credit-risk datasets of 10,000+ records and built Python visualizations (Pandas, Matplotlib, Seaborn); supported a machine-learning fraud detection model.",
    ],
  },
];

const ProfessionalExperience = () => {
  return (
    <section id="professional-experience">
      <h5>Where I have worked</h5>
      <h2>Experience</h2>
      <div className="experience__container container grid grid-cols-1 gap-[2rem] max-sm:gap-[1rem]">
        {roles.map((role) => (
          <div
            key={role.title}
            className="experience__item col-span-1 max-md:mx-auto max-md:my-0 max-md:w-[85%] max-md:p-[2rem] max-sm:w-[100%] max-sm:px-[1rem] max-sm:py-[2rem]"
          >
            <h3 className="color-primary mb-[0.5rem]">{role.title}</h3>
            <h4 className="text-light">{role.org}</h4>
            <p className="text-light">{role.dates}</p>
            <ul className="mt-2 list-disc pl-5">
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProfessionalExperience;
