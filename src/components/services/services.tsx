import { BsCheck2All } from "react-icons/bs";

const areas: { title: string; points: string[] }[] = [
  {
    title: "Backend APIs",
    points: [
      "REST APIs in FastAPI and Flask with Pydantic validation",
      "Schema design and indexing on PostgreSQL, MongoDB and MySQL",
      "Race-safe writes: unique indexes, atomic updates, optimistic concurrency",
      "JWT and OTP authentication",
    ],
  },
  {
    title: "Full-Stack Products",
    points: [
      "Next.js and React frontends on top of my own APIs",
      "Production apps for real estate and financial-services clients",
      "Docker, GitHub Actions CI and deployment on OCI, Render and Vercel",
      "Branch protection and merge workflows for team repositories",
    ],
  },
  {
    title: "GenAI Services",
    points: [
      "LangGraph and LangChain agents with strict Pydantic outputs",
      "RAG and embedding search with FAISS and sentence-transformers",
      "LLM pipelines served behind FastAPI endpoints",
      "Optional local-LLM scoring with llama.cpp",
    ],
  },
];

const Services = () => {
  return (
    <section id="services">
      <h5>What I build</h5>
      <h2>Focus Areas</h2>
      <div className="services_container container grid grid-cols-3 gap-[3rem] max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-[1.5rem]">
        {areas.map((area) => (
          <article
            key={area.title}
            className="service hover:cursor-default hover:border-[#2f2f69] hover:bg-transparent max-md:h-auto"
          >
            <div className="service__head">
              <h3>{area.title}</h3>
            </div>
            <ul className="service__list p-[1.8rem] pl-[1.6rem]">
              {area.points.map((point) => (
                <li key={point}>
                  <BsCheck2All className="service__list-icon" />
                  <p>{point}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
