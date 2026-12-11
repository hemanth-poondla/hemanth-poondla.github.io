import { Layout } from "@/components/layout/Layout";
import { useReveal } from "@/hooks/use-reveal";


const jobs = [
  {
    year: "2023 - Present",
    location: "Hyderabad, India",
    title: "Senior Product Engineer",
    company: "Temenos India Pvt. Ltd.",
    description: "Leading Supply Chain Finance UX, building internal AI tooling, and mentoring the team.",
    highlights: ["Shipped an AI code-review tool", "Built a RAG docs assistant", "Top-ranked UX redesign"],
    responsibilities: [
      "Built and rolled out an AI-assisted code review tool (LLM analysis to flag issues and speed up reviews)",
      "Built a retrieval-based (RAG) documentation assistant for team docs",
      "Iterated on prompt design and evaluation for internal LLM tooling",
      "Delivered a unified UX redesign for Supply Chain Finance, top-ranked internally",
      "Partnered across teams on a corporate origination banking product",
    ],
    tools: ["React", "TypeScript", "LangChain", "OpenAI API", "Tailwind", "Git"],
  },
  {
    year: "2020 - 2023",
    location: "Hyderabad, India",
    title: "Software Development Engineer",
    company: "Temenos India Pvt. Ltd.",
    description: "Led Trade Finance features across a Corporate Banking application.",
    highlights: ["Mentored 4 developers", "Built the Trade Finance suite", "Modularized a Retail Banking app"],
    responsibilities: [
      "Built Import LC, Export LC, Issued/Received Guarantees and Collections",
      "Mentored and trained 4 new developers to full role competency",
      "Modularized a large Retail Banking app into smaller micro-apps",
      "Built out Payments Module features",
    ],
    tools: ["React", "JavaScript", "REST APIs", "Git", "Jenkins"],
  },
  {
    year: "2019 - 2020",
    location: "Hyderabad, India",
    title: "Associate Software Development Engineer",
    company: "Kony India Pvt. Ltd.",
    description: "Contributed to Online and Mobile Banking modules.",
    highlights: ["Owned User Management & FX UI", "Cut costs on legacy codebases"],
    responsibilities: [
      "Owned UI development for User Management and Foreign Exchange modules",
      "Delivered feature builds and critical bug fixes",
      "Cut operating costs by revising and modularizing legacy codebases",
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
          <div className="eyebrow">Career / 2019 — now</div>
          <h1 className="section-title">Six years of <span className="orange">banking-grade</span> engineering.</h1>
          <p className="pg-lede">From Trade Finance to Supply Chain UX, now applying that production discipline to GenAI.</p>
          <div className="pg-actions">
            <a className="pg-btn solid" href="/resume.pdf" download="Hemanth_Poondla_Resume.pdf">Download résumé <span>↓</span></a>
            <a className="pg-btn" href="/projects">See the products <span>→</span></a>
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
                <div className="job-hl">{j.highlights.map((h) => <span key={h}>{h}</span>)}</div>
                <ul className="job-list">{j.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
                <div className="tag-row">{j.tools.map((t) => <b key={t}>{t}</b>)}</div>
              </div>
            </article>
          ))}
        </section>

        <section className="pg-sec reveal">
          <div className="job" style={{ padding: 0, border: 0 }}>
            <div className="job-meta"><div className="job-year">2016 — 2020</div><div className="job-co">Education</div></div>
            <div className="job-main">
              <h3>B.Tech, Computer Science &amp; Engineering</h3>
              <p>Keshav Memorial Institute of Technology, Hyderabad · CGPA 7.8</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Work;
