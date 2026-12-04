import { BsPatchCheckFill } from "react-icons/bs";

const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: "Languages & Backend",
    skills: ["Python", "TypeScript", "FastAPI", "Flask", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    title: "Frontend",
    skills: ["Next.js", "React"],
  },
  {
    title: "AI / LLM",
    skills: ["LangGraph", "LangChain", "RAG", "FAISS"],
  },
  {
    title: "DevOps & Cloud",
    skills: ["Docker", "GitHub Actions", "OCI"],
  },
];

const Experience = () => {
  return (
    <section id="experience">
      <h5>What I work with</h5>
      <h2>Skills</h2>
      <div className="experience__container container grid grid-cols-2 gap-[2rem] max-md:grid-cols-1 max-sm:gap-[1rem]">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="experience__frontend max-md:mx-auto max-md:my-0 max-md:w-[85%] max-md:p-[2rem] max-sm:w-[100%] max-sm:px-[1rem] max-sm:py-[2rem]"
          >
            <h3 className="color-primary mb-[1.5rem] text-center">
              {group.title}
            </h3>
            <div className="experience__content grid grid-cols-2 gap-y-[1rem] max-md:p-[1rem] max-xsm:grid-cols-1">
              {group.skills.map((skill) => (
                <article
                  key={skill}
                  className="experience__details flex gap-[1rem]"
                >
                  <BsPatchCheckFill className="color-primary mt-[6px]" />
                  <h4>{skill}</h4>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
