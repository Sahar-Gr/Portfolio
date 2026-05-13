import { portfolioData } from "@/data/portfolio";

export function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-16">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-black/45 dark:text-white/45">
          Projects
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-black dark:text-white">
          Selected work
        </h2>
      </div>

      <div className="space-y-8">
        {projects.map((project) => (
          <article
            key={project.title}
            className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm transition sm:p-10 dark:border-white/10 dark:bg-[#121212] dark:text-white"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-black sm:text-3xl dark:text-white">
              {project.title}
            </h3>

            {project.repoUrls && (
  <div className="mt-4 flex flex-wrap gap-3">
    {project.repoUrls.map((repo) => (
      <a
        key={repo.url}
        href={repo.url}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-black/75 transition hover:border-black/20 hover:bg-black/[0.04] hover:text-black focus:outline-none focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-white/[0.03] dark:text-white/85 dark:hover:border-white/20 dark:hover:bg-white/[0.08] dark:hover:text-white dark:focus:ring-white/10"
      >
        <GitHubIcon />
        <span>{repo.label}</span>
      </a>
    ))}
  </div>
)}

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <ProjectBlock title="Context" items={[project.context]} />
              <ProjectBlock title="My Role" items={project.role} />

              <div className="rounded-2xl border border-black/10 bg-black/[0.03] p-5 dark:border-white/10 dark:bg-white/[0.03]">
                <ProjectBlock
                  title={project.approachTitle}
                  items={project.approach}
                />
              </div>

              <ProjectBlock title="Key Risks Identified" items={project.risks} />
              <ProjectBlock title="Results & Findings" items={project.results} />
              <ProjectTags title="Technologies" items={project.technologies} />
              <ProjectBlock title="Key Learnings" items={project.learnings} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectBlock({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-black/40 dark:text-white/40">
        {title}
      </h4>

      <ul className="space-y-3 text-sm leading-7 text-black/75 sm:text-base dark:text-white/75">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black dark:bg-white" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectTags({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-black/40 dark:text-white/40">
        {title}
      </h4>

      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-black/10 px-3 py-1 text-sm text-black/70 dark:border-white/10 dark:text-white/70"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 fill-current"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.5 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.2-3.37-1.2-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .08 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.95-2.33 4.81-4.56 5.07.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .28.18.61.69.5A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}