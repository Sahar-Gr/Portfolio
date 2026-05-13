import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-16">
      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-black/45 dark:text-white/45">
            {about.title}
          </p>
        </div>

        <div className="space-y-4 text-base leading-7 text-black/75 dark:text-white/75">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}