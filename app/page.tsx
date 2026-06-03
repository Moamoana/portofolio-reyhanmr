const experience = [
  {
    role: "Data Engineer",
    company: "Nolimit Indonesia",
    period: "Jul 2025 – Present",
    points: [
      "Designed and maintained distributed web crawling infrastructure for JavaScript-heavy news portals and social platforms across Indonesian and Malaysian media.",
      "Built and operated Kafka-based ingestion pipelines processing high-volume news and social data, with Celery workers and Beanstalkd queues distributing tasks across multiple servers.",
      "Developed and deployed Apache Airflow 3.x DAGs to orchestrate crawl schedules, data-quality checks, and pipeline automation in a multi-server production environment.",
      "Built an internal monitoring platform (Django) with Prometheus metrics, Grafana dashboards, and Telegraf-based metric collection.",
      "Containerized core services with Docker and migrated the operational database to PostgreSQL, standardizing deployments across web, worker, and endpoint components.",
      "Maintained Elasticsearch indices for article storage and retrieval, and MinIO object storage for raw data archiving.",
    ],
  },
  {
    role: "Data Quality Assurance Engineer",
    company: "Nolimit Indonesia",
    period: "Sep 2023 – Jul 2025",
    points: [
      "Developed Python automation for crawling and validating data from 1,000+ Indonesian and Malaysian news portals, significantly reducing manual QA effort.",
      "Maintained MySQL databases and application servers used in the crawl and data-distribution pipeline.",
      "Rebuilt crawl monitoring after a data-center migration: reconstructed Grafana dashboards, regenerated Telegraf configs, and restored metric collection.",
      "Performed large-scale data cleaning on media datasets, producing structured outputs for analyst consumption.",
      "Resolved ~95% of analyst and customer data issues within 24 hours; authored internal troubleshooting guides adopted across the team.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Ciheul Technology",
    period: "Mar 2023 – Sep 2023",
    points: [
      "Built an internal error-tracking system (Django) to help engineering teams monitor and log system issues.",
      "Created UI mockups in Figma, improving design-to-development handoff.",
    ],
  },
];

const projects = [
  {
    name: "Social Recovery & Keyword Crawlers",
    blurb:
      "Twitter, TikTok, and Threads collectors on a Beanstalkd to Redis to Kafka stack, with time-windowed collection and structured JSON output.",
    tags: ["Python", "Kafka", "Beanstalkd", "Redis"],
  },
  {
    name: "Ops Monitoring Platform",
    blurb:
      "Internal Django platform exposing Prometheus metrics with Grafana dashboards across InfluxDB, PostgreSQL, and Beanstalkd datasources.",
    tags: ["Django", "Prometheus", "Grafana", "Telegraf"],
  },
  {
    name: "Airflow Orchestration",
    blurb:
      "Apache Airflow 3.x DAGs coordinating crawl schedules, data-quality checks, and pipeline automation across multiple production servers.",
    tags: ["Airflow", "Python", "Linux"],
  },
  {
    name: "Content Cleaning Pipeline",
    blurb:
      "Article-cleaning utilities that strip recommendation noise, reducing false-positive keyword matches in media monitoring reports.",
    tags: ["Python", "Elasticsearch"],
  },
];

const skills = [
  {
    group: "Languages & Frameworks",
    items: "Python (Scrapy, Playwright, FastAPI, Django), Node.js, PHP",
  },
  {
    group: "Data Infrastructure",
    items: "Apache Kafka, Apache Airflow 3.x, Celery, Beanstalkd, Redis",
  },
  {
    group: "Databases & Storage",
    items: "PostgreSQL, MySQL, Elasticsearch, InfluxDB, MinIO",
  },
  {
    group: "Monitoring & Ops",
    items: "Grafana, Prometheus, Telegraf, Docker, Linux (multi-server)",
  },
];

const education = [
  {
    school: "STMIK AMIKBANDUNG",
    detail: "Bachelor's Degree in Information Technology — GPA 3.51 / 4.00",
    period: "2020 – 2025",
  },
  {
    school: "SMK Negeri 2 Kota Bandung",
    detail: "Computer Engineering & Networking",
    period: "2017 – 2020",
  },
];

const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-4xl px-6 py-16">
      <h2 className="mb-8 text-sm font-semibold uppercase tracking-widest text-sky-400">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main className="flex-1">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[#0b0f17]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <span className="font-mono text-sm font-semibold text-sky-400">
            reyhan.mr
          </span>
          <ul className="hidden gap-6 text-sm text-slate-300 sm:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a className="hover:text-white" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section className="mx-auto w-full max-w-4xl px-6 pb-8 pt-20">
        <p className="mb-3 font-mono text-sm text-sky-400">Hi, my name is</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Reyhan Muhamad Ramdan
        </h1>
        <p className="mt-3 text-2xl font-semibold text-slate-400 sm:text-3xl">
          I build distributed crawling systems and data pipelines.
        </p>
        <p className="mt-6 max-w-2xl text-slate-300">
          Data Engineer with 2+ years of production experience building and
          operating large-scale crawling infrastructure and data pipelines for
          Indonesian and Malaysian media monitoring. I own systems end-to-end,
          from spider to production infrastructure.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <a
            className="rounded-md bg-sky-500 px-5 py-2.5 font-medium text-white transition hover:bg-sky-400"
            href="mailto:reyhanramdann@gmail.com"
          >
            Get in touch
          </a>
          <a
            className="rounded-md border border-white/15 px-5 py-2.5 font-medium text-slate-200 transition hover:border-white/40"
            href="https://linkedin.com/in/reyhan-muhamad-ramdan-3392b0294"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <Section id="about" title="About">
        <div className="space-y-4 text-slate-300">
          <p>
            I work across the full data infrastructure stack — web crawlers,
            Kafka ingestion pipelines, Airflow orchestration, Elasticsearch
            indexing, and multi-server Linux operations. Currently I support a
            platform that monitors hundreds of online media and social sources
            in real time.
          </p>
          <p>
            I am comfortable owning a system from the first line of a spider all
            the way to debugging production infrastructure, and I care about
            reliable data flow, clean datasets, and observable systems.
          </p>
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <div className="space-y-10">
          {experience.map((job) => (
            <div key={`${job.company}-${job.role}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold text-white">
                  {job.role} <span className="text-sky-400">· {job.company}</span>
                </h3>
                <span className="font-mono text-sm text-slate-400">
                  {job.period}
                </span>
              </div>
              <ul className="mt-4 space-y-2">
                {job.points.map((point, i) => (
                  <li key={i} className="flex gap-3 text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Selected Work">
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.name}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-sky-400/40"
            >
              <h3 className="text-lg font-semibold text-white">{project.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{project.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Technical Skills">
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.group}>
              <h3 className="font-semibold text-white">{skill.group}</h3>
              <p className="mt-1 text-sm text-slate-300">{skill.items}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <h3 className="font-semibold text-white">Education</h3>
          <div className="mt-4 space-y-4">
            {education.map((school) => (
              <div
                key={school.school}
                className="flex flex-wrap items-baseline justify-between gap-x-4"
              >
                <div>
                  <p className="font-medium text-slate-200">{school.school}</p>
                  <p className="text-sm text-slate-400">{school.detail}</p>
                </div>
                <span className="font-mono text-sm text-slate-400">
                  {school.period}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10">
          <h3 className="font-semibold text-white">Languages</h3>
          <p className="mt-1 text-sm text-slate-300">
            Indonesian — Native · English — C2 Proficient (EFSET 74/100)
          </p>
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h3 className="text-2xl font-bold text-white">Let&apos;s talk</h3>
          <p className="mx-auto mt-3 max-w-md text-slate-300">
            I am open to data engineering roles and interesting infrastructure
            problems. The fastest way to reach me is email.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
            <a
              className="rounded-md bg-sky-500 px-5 py-2.5 font-medium text-white transition hover:bg-sky-400"
              href="mailto:reyhanramdann@gmail.com"
            >
              reyhanramdann@gmail.com
            </a>
            <a
              className="rounded-md border border-white/15 px-5 py-2.5 font-medium text-slate-200 transition hover:border-white/40"
              href="tel:+6285764756758"
            >
              +62 857-6475-6758
            </a>
          </div>
        </div>
      </Section>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        Built with Next.js and Tailwind CSS · Bandung, Indonesia
      </footer>
    </main>
  );
}
