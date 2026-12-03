import StarField from "./components/StarField";
import SigmoidConstellation from "./components/SigmoidConstellation";
import ProjectCard from "./components/ProjectCard";
import LinkButton from "./components/LinkButton";
import { learning, links, projects, skills } from "./data";

// Shared spacing for every section ("band") and the centered content column
const band = "px-[max(5vw,16px)] py-[clamp(40px,6vw,88px)]";
const wrap = "mx-auto max-w-[1180px]";
const h2 = "mb-2 text-[length:clamp(28px,4vw,40px)] font-semibold";
const sub = "mb-8 max-w-[62ch] text-mute";
const card =
  "flex flex-col gap-3 rounded-[18px] border border-line bg-[linear-gradient(160deg,rgba(16,38,32,.9),rgba(8,16,20,.92))] p-6";

function Nav() {
  const item = "py-2 text-[15px] text-mute transition-colors hover:text-ink";
  return (
    <nav className="sticky top-0 z-10 border-b border-line bg-space/80 backdrop-blur-md">
      <div className={`${wrap} flex flex-wrap items-center gap-x-[22px] gap-y-1.5 px-[max(5vw,16px)] py-3`}>
        <b className="mr-auto font-display font-semibold">Assanali Toktasynov</b>
        <a className={item} href="#projects">Projects</a>
        <a className={`${item} hidden sm:inline`} href="#skills">Skills</a>
        <a className={`${item} hidden sm:inline`} href="#education">Education</a>
        <a className={item} href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className={band}>
      <div className={`${wrap} grid items-center gap-[clamp(24px,4vw,56px)] md:grid-cols-[1.05fr_1fr]`}>
        <div>
          <h1 className="text-[length:clamp(36px,6vw,58px)] font-bold">Assanali Toktasynov</h1>
          <p className="mt-3.5 mb-[18px] font-display text-[length:clamp(18px,2.2vw,22px)] text-mint">
            Aspiring Machine Learning Engineer · Data Science student
          </p>
          <p className="mb-[26px] max-w-[60ch] text-base text-mute sm:text-[17px]">
            Third-year Data Science student at SDU University, Almaty. I build end-to-end projects — from scraping and
            cleaning raw data to training, evaluating and explaining models. Now learning Docker, FastAPI and CI/CD to
            take models into production.
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkButton href={links.cv} main>Download CV</LinkButton>
            <LinkButton href={links.github}>GitHub</LinkButton>
            <LinkButton href={links.linkedin}>LinkedIn</LinkButton>
          </div>
          <p className="mt-[22px] text-[15px] text-mute">
            Open to Machine Learning Engineer internships · Almaty, Kazakhstan
          </p>
        </div>
        <SigmoidConstellation />
      </div>
    </header>
  );
}

function Projects() {
  return (
    <section id="projects" className={band}>
      <div className={wrap}>
        <h2 className={h2}>Projects</h2>
        <p className={sub}>Five projects, from data collection to machine learning. Each card shows the main result first.</p>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className={band}>
      <div className={wrap}>
        <h2 className={h2}>Skills</h2>
        <p className={sub}>What I use in my projects and coursework.</p>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] gap-[18px]">
          {skills.map((group) => (
            <div key={group.name} className="border-t border-line pt-3.5">
              <h3 className="mb-2 text-base font-semibold text-mint">{group.name}</h3>
              <p className="text-[15px] text-body">{group.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className={band}>
      <div className={`${wrap} grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-5`}>
        <div className={card}>
          <h3 className="text-xl font-semibold">Education</h3>
          <p className="text-body">
            <b className="text-ink">SDU University</b> — Bachelor of Data Science, expected 2028
          </p>
          <p className="text-body">
            Relevant coursework: Machine Learning, Modern Regression Analysis, Bayesian Statistics, Algorithms &amp;
            Programming.
          </p>
        </div>
        <div className={card}>
          <h3 className="text-xl font-semibold">Certificates</h3>
          <ul className="list-disc space-y-1 pl-[18px] text-body">
            <li>
              <b className="text-ink">Coursera</b> — Advanced Learning Algorithms (Andrew Ng): neural networks, decision
              trees, tree ensembles
            </li>
            <li>
              <b className="text-ink">nFactorial School</b> — Data Science Program, 23 weeks (Feb–Jul 2026)
            </li>
          </ul>
          <h3 className="mt-2 text-xl font-semibold">Currently learning</h3>
          <div className="flex flex-wrap gap-2">
            {learning.map((topic) => (
              <span key={topic} className="rounded-full border border-dashed border-lime/45 px-3 py-1.5 text-sm text-lime">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className={`${band} text-center`}>
      <div className={wrap}>
        <h2 className={h2}>Let's talk</h2>
        <p className="mx-auto mt-2 mb-[18px] max-w-[62ch] text-mute">
          Looking for a Machine Learning Engineer internship. The fastest way to reach me is email.
        </p>
        <a href={`mailto:${links.email}`} className="font-display text-[length:clamp(20px,3vw,28px)] text-ink hover:underline">
          {links.email}
        </a>
        <div className="mt-[22px] flex flex-wrap justify-center gap-3">
          <LinkButton href={links.github}>GitHub</LinkButton>
          <LinkButton href={links.linkedin}>LinkedIn</LinkButton>
          <LinkButton href={links.cv}>CV (PDF)</LinkButton>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <StarField />
      <Nav />
      <Hero />
      <main>
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-line px-4 pt-6 pb-10 text-center text-[13px] text-mute">
        © {new Date().getFullYear()} Assanali Toktasynov · Almaty, Kazakhstan
      </footer>
    </>
  );
}
