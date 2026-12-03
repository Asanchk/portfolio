import type { Project } from "../data";

/** Small dotted "constellation" in the corner of every card */
function CornerStars() {
  return (
    <svg viewBox="0 0 70 44" aria-hidden="true" className="absolute top-4 right-4 h-11 w-[70px] opacity-50">
      <polyline points="4,38 20,30 34,22 48,12 66,6" fill="none" stroke="#5ef08c" strokeWidth="1" strokeDasharray="2 3" />
      <g fill="#e8f3ee">
        <circle cx="4" cy="38" r="1.6" />
        <circle cx="20" cy="30" r="2.2" />
        <circle cx="34" cy="22" r="1.4" />
        <circle cx="48" cy="12" r="2" />
        <circle cx="66" cy="6" r="1.6" />
      </g>
    </svg>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const { title, result, summary, points, tags, url, badge } = project;

  return (
    <article className="relative flex flex-col gap-3 overflow-hidden rounded-[18px] border border-line bg-[linear-gradient(160deg,rgba(16,38,32,.9),rgba(8,16,20,.92))] p-6 transition-colors hover:border-[#2f6a4c]">
      <CornerStars />

      {badge && (
        <span className="self-start rounded-full border border-lime/35 bg-lime/10 px-2.5 py-0.5 text-[13px] text-lime">
          {badge}
        </span>
      )}

      <h3 className="pr-[70px] text-xl font-semibold">{title}</h3>

      {result && (
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-display text-[32px] leading-none font-bold text-lime">{result.value}</span>
          <span className="text-sm text-mute">{result.label}</span>
        </div>
      )}

      <p className="text-body">{summary}</p>

      <ul className="list-disc space-y-1 pl-[18px] text-body">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-1.5">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full border border-steel/30 bg-steel/10 px-2.5 py-0.5 text-[13px] text-steel">
            {tag}
          </span>
        ))}
      </div>

      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-mint hover:underline">
          View code on GitHub →
        </a>
      )}
    </article>
  );
}
