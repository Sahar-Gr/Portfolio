import { portfolioData } from "@/data/portfolio";

export function ContactSection() {
  const { contact } = portfolioData;

  return (
    <section id="contact" className="py-16">
      <div className="rounded-3xl border border-black/10 bg-black px-6 py-10 text-white shadow-sm transition sm:px-8 dark:border-white/10 dark:bg-[#111111] dark:text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60 dark:text-white/45">
          {contact.title}
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
          Let’s connect
        </h2>

        <p className="mt-4 max-w-2xl text-base leading-7 text-white/75 dark:text-white/70">
  {contact.text}
</p>

<p className="mt-3 text-sm text-white/60 dark:text-white/60">
  Available for immediate opportunities.
</p>

        <div className="mt-8 flex flex-col gap-4 text-sm sm:text-base">
          <ContactLink
            href={contact.github}
            external
            icon={<GitHubIcon />}
            label="GitHub"
          />

          <ContactLink
            href={contact.linkedin}
            external
            icon={<LinkedInIcon />}
            label="LinkedIn"
          />

          <ContactLink
            href={`mailto:${contact.email}`}
            icon={<MailIcon />}
            label={contact.email}
          />
        </div>
      </div>
    </section>
  );
}

function ContactLink({
  href,
  label,
  icon,
  external = false,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="inline-flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-white/85 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white focus:outline-none focus:ring-2 focus:ring-white/15"
    >
      <span className="text-white/80">{icon}</span>
      <span>{label}</span>
    </a>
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

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 fill-current"
    >
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3C4.17 3 3.31 3.88 3.31 4.97c0 1.08.86 1.96 1.94 1.96 1.07 0 1.94-.88 1.94-1.96C7.19 3.88 6.32 3 5.25 3ZM20.69 12.87c0-3.07-1.64-4.5-3.83-4.5-1.76 0-2.55.97-2.99 1.65V8.5h-3.38c.04 1 .04 11.5 0 11.5h3.38v-6.42c0-.34.02-.68.13-.92.27-.68.9-1.38 1.95-1.38 1.38 0 1.93 1.04 1.93 2.56V20H21c0 0 .04-6.3.04-7.13Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 fill-none stroke-current"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.75 6.75h16.5v10.5H3.75z" />
      <path d="m4.5 7.5 7.5 6 7.5-6" />
    </svg>
  );
}