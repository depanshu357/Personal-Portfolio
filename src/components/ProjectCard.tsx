export type Project = {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
};

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <article className="group relative bg-surface-container-lowest border border-outline-variant/40 rounded-lg p-8 hover:-translate-y-1 transition-transform duration-300 shadow-[inset_0_1px_3px_rgba(74,55,40,0.04)]">
      <h3 className="font-serif text-h3 text-primary leading-tight mb-3">
        {project.title}
      </h3>
      <p className="text-body-md text-on-surface-variant mb-6">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded bg-gold/15 text-primary text-label-caps font-bold tracking-[0.1em] uppercase"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex gap-4 pt-4 border-t border-outline-variant/30">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-label-caps font-bold tracking-[0.1em] text-primary hover:text-secondary uppercase transition-colors"
          >
            Live
            <span className="material-symbols-outlined text-base">
              arrow_outward
            </span>
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-label-caps font-bold tracking-[0.1em] text-on-surface-variant hover:text-primary uppercase transition-colors"
          >
            Source
            <span className="material-symbols-outlined text-base">
              code
            </span>
          </a>
        )}
      </div>
    </article>
  );
}
