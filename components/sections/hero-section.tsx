import { portfolioData } from "@/data/portfolio";
import Image from "next/image"; // Import nécessaire pour la photo [cite: 175]

export function HeroSection() {
  const { hero } = portfolioData;

  return (
    <section className="border-b border-black/10 py-20 dark:border-white/10">
      <div className="max-w-5xl flex flex-col md:flex-row items-center gap-10">
        
        {/* 📸 SECTION PHOTO */}
        <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-black/10 dark:border-white/10">
          <Image
            src="/photo-sahar.png" // Assure-toi que ta photo est dans le dossier /public 
            alt={hero.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-black/55 dark:text-white/55">
            {hero.eyebrow}
          </p>

          {/* 👤 TON NOM (Dynamique depuis portfolio.ts) */}
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            {hero.title} 
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-black/70 sm:text-lg dark:text-white/70">
            {hero.description}
          </p>

          <p className="mt-4 text-lg text-black/60 dark:text-white/60">
            Test & Validation Engineer | QA Automation | Embedded Systems
          </p>

          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-black/20 bg-black/[0.06] px-7 py-3 text-sm font-semibold text-black transition hover:bg-black/[0.1] focus:outline-none focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/[0.12] dark:focus:ring-white/10"
            >
              <span>View Projects</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-black/10 bg-transparent px-7 py-3 text-sm font-medium text-black/75 transition hover:border-black/20 hover:bg-black/[0.05] hover:text-black focus:outline-none focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:text-white/80 dark:hover:border-white/20 dark:hover:bg-white/[0.08] dark:hover:text-white dark:focus:ring-white/10"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}