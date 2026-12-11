import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { useReveal } from "@/hooks/use-reveal";

const jobs = [
  {
    year: "2023 - Present",
    location: "Hyderabad, India",
    title: "Senior Product Engineer",
    company: "Temenos India Pvt. Ltd.",
    description: "Supply Chain Finance UX, internal AI tooling and mentoring.",
    responsibilities: [
      "Built an AI code-review tool: an LLM reads each pull-request diff against team conventions and flags issues for the developer to check.",
      "Built a retrieval-based (RAG) assistant over team documentation.",
      "Tuned prompts and evaluation for both internal LLM tools.",
      "Designed the unified UX for Supply Chain Finance, ranked top internally.",
      "Worked across teams on a corporate origination banking product.",
    ],
    proof: { label: "See how the code-review tool works", to: "/#journey" },
    tools: ["React", "TypeScript", "LangChain", "OpenAI API", "Tailwind", "Git"],
  },
  {
    year: "2020 - 2023",
    location: "Hyderabad, India",
    title: "Software Development Engineer",
    company: "Temenos India Pvt. Ltd.",
    description: "Trade Finance features in a Corporate Banking application.",
    responsibilities: [
      "Built Import LC, Export LC, Issued and Received Guarantees, and Collections.",
      "Trained 4 new developers until they could own work independently.",
      "Split a large Retail Banking app into smaller micro-apps.",
      "Built features in the Payments module.",
    ],
    tools: ["React", "JavaScript", "REST APIs", "Git", "Jenkins"],
  },
  {
    year: "2019 - 2020",
    location: "Hyderabad, India",
    title: "Associate Software Development Engineer",
    company: "Kony India Pvt. Ltd.",
    description: "Online and Mobile Banking modules.",
    responsibilities: [
      "Owned the UI for User Management and Foreign Exchange.",
      "Shipped features and critical bug fixes.",
      "Lowered operating costs by modularising legacy codebases.",
    ],
    tools: ["JavaScript", "HTML5", "CSS3", "REST APIs"],
  },
];

const Work = () => {
  useReveal();
  return (
    <Layout>
      <div className="wrap">
        <section className="pg-hero reveal">
          <div className="eyebrow">Work</div>
          <h1 className="section-title">Six years in banking software.</h1>
          <p className="pg-lede">Trade Finance, Payments and Supply Chain UX at Temenos and Kony, and lately internal AI tools.</p>
          <div className="pg-actions">
            <a className="pg-btn solid" href="/resume.pdf" download="Hemanth_Poondla_Resume.pdf">Download résumé <span>↓</span></a>
            <Link className="pg-btn" to="/projects">See my products <span>→</span></Link>
          </div>
        </section>

        <section>
          {jobs.map((j) => (
            <article key={j.title} className="job reveal">
              <div className="job-meta">
                <div className="job-year">{j.year}</div>
                <div className="job-co">{j.company}</div>
                <div className="job-loc">{j.location}</div>
              </div>
              <div className="job-main">
                <h3>{j.title}</h3>
                <p>{j.description}</p>
                <ul className="job-list">{j.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
                {j.proof && <Link className="job-proof" to={j.proof.to}>{j.proof.label} →</Link>}
                <div className="tag-row">{j.tools.map((t) => <b key={t}>{t}</b>)}</div>
              </div>
            </article>
          ))}
        </section>

        <section className="pg-sec reveal">
          <div className="job" style={{ padding: 0, border: 0 }}>
            <div className="job-meta"><div className="job-year">2016 - 2020</div><div className="job-co">Education</div></div>
            <div className="job-main">
              <h3>B.Tech, Computer Science and Engineering</h3>
              <p>Keshav Memorial Institute of Technology, Hyderabad. CGPA 7.8.</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Work;
