import { portfolioData } from "@/data/portfolio";

export function TestingMindsetSection() {
  const { mindset } = portfolioData;

  return (
    <section id="testing-mindset" className="py-16">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-black/45 dark:text-white/45">
          {mindset.title}
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-black dark:text-white">
          How I approach testing
        </h2>

        <p className="mt-4 text-base leading-7 text-black/70 dark:text-white/70">
          {mindset.intro}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {mindset.items.map((item, index) => (
          <div
            key={item.title}
            className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition dark:border-white/10 dark:bg-[#121212] dark:text-white"
          >
            <p className="text-sm font-medium text-black/40 dark:text-white/40">
              0{index + 1}
            </p>

            <h3 className="mt-2 text-xl font-semibold text-black dark:text-white">
              {item.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-black/70 sm:text-base dark:text-white/70">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-3xl text-base leading-7 text-black/70 dark:text-white/70">
        {mindset.closing}
      </p>
    </section>
  );
}