interface Project {
  year: string;
  title: string;
  desc: React.ReactNode;
  tags: string[];
  links: { href: string; icon: string }[];
  delay?: string;
}

const PROJECTS: Project[] = [
  {
    year: '2025',
    title: 'AccessLens — VS Code Accessibility Extension',
    desc: 'Built at a hackathon at Equinix. A VS Code extension that statically analyzes HTML/JSX code in real-time and flags WCAG accessibility violations — missing alt text, poor color contrast, missing ARIA labels — with inline diagnostics and one-click auto-fixes. Helps developers ship accessible UIs without leaving their editor.',
    tags: ['TypeScript', 'VS Code API', 'AST Parsing', 'WCAG', 'Accessibility', 'Hackathon'],
    links: [{ href: 'https://github.com/varma4194/accesslens', icon: 'fab fa-github' }],
  },
  {
    year: '2025',
    title: 'CodeGuard — AI Agentic Code Review Agent',
    desc: 'An autonomous multi-agent system that performs intelligent code review as a GitHub Action. The orchestrator agent breaks pull requests into chunks, delegates to specialized sub-agents (security scanner, performance analyzer, test coverage assessor), and synthesizes a structured report with prioritized recommendations — all before human review.',
    tags: ['Python', 'LangGraph', 'OpenAI', 'GitHub Actions', 'Multi-Agent', 'RAG'],
    links: [{ href: 'https://github.com/varma4194/codeguard', icon: 'fab fa-github' }],
    delay: '.08s',
  },
  {
    year: '2024',
    title: 'Mood-Based Music Recommendations',
    desc: 'Real-time web app that reads your emotion from a photo and builds a Spotify playlist to match. 95% emotion accuracy via Amazon Rekognition, sub-2s response time on AWS Elastic Beanstalk. 200+ users, 99.9% uptime with Docker + Kubernetes orchestration.',
    tags: ['Angular', 'RxJS', 'AWS Rekognition', 'Spotify API', 'Docker', 'Kubernetes'],
    links: [
      { href: '#', icon: 'fab fa-github' },
      { href: '#', icon: 'fas fa-arrow-up-right-from-square' },
    ],
    delay: '.12s',
  },
  {
    year: '2026',
    title: 'Spring Boot Rate Limiter',
    desc: (
      <>
        A drop-in rate limiting library for Spring Boot. Add a single <code>@RateLimit</code> annotation
        to any endpoint and it enforces per-user or per-IP request limits using a Redis sliding window
        counter. No config headaches — works out of the box and handles bursts cleanly.
      </>
    ),
    tags: ['Java', 'Spring Boot', 'Redis', 'AOP', 'Open Source'],
    links: [{ href: 'https://github.com/varma4194/spring-rate-limiter', icon: 'fab fa-github' }],
    delay: '.16s',
  },
  {
    year: '2026',
    title: 'Kafka DLQ Monitor',
    desc: 'A lightweight Spring Boot app for keeping an eye on Kafka dead letter topics. Failed messages show up in a simple web UI — you can see the error, retry the message, or discard it. Built out of a real pain point: DLT messages were piling up with no easy way to inspect or reprocess them without writing ad-hoc consumers.',
    tags: ['Java', 'Spring Boot', 'Kafka', 'Kafka AdminClient', 'Vanilla JS'],
    links: [{ href: 'https://github.com/varma4194/kafka-dlq-monitor', icon: 'fab fa-github' }],
    delay: '.20s',
  },
  {
    year: '2026',
    title: 'Spring Batch Job Monitor',
    desc: "A small dashboard for Spring Batch jobs. Reads straight from Batch's metadata tables and shows execution history, step-level status, duration, and exit codes — all in one page. Useful when log-diving isn't cutting it anymore and you want a quick overview of what ran and what didn't.",
    tags: ['Java', 'Spring Boot', 'Spring Batch', 'REST API', 'Vanilla JS'],
    links: [{ href: 'https://github.com/varma4194/spring-batch-monitor', icon: 'fab fa-github' }],
    delay: '.24s',
  },
  {
    year: '2026',
    title: 'Feature Flags for Spring Boot',
    desc: (
      <>
        Lightweight feature flag library. Annotate any Spring bean method with{' '}
        <code>@FeatureFlag(&quot;flag-name&quot;)</code> and toggle it on or off from Redis or a config
        file — no redeploy needed. Useful for safely rolling out a risky change or killing a broken
        feature path in production without waking everyone up.
      </>
    ),
    tags: ['Java', 'Spring Boot', 'Redis', 'AOP', 'Open Source'],
    links: [{ href: 'https://github.com/varma4194/feature-flag-spring', icon: 'fab fa-github' }],
    delay: '.28s',
  },
];

export function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="eyebrow rv">Projects</div>
        <div className="sec-title rv">
          Things I&apos;ve <span className="gr">Built</span>
        </div>
        <p className="sec-sub rv">Side projects where I owned the whole thing — cloud infra to the CSS.</p>
        <div className="proj-list">
          {PROJECTS.map((p) => (
            <div className="proj-item rv" style={p.delay ? { ['--d' as string]: p.delay } : undefined} key={p.title}>
              <div className="proj-year">{p.year}</div>
              <div>
                <div className="proj-title">{p.title}</div>
                <p className="proj-desc">{p.desc}</p>
                <div className="ttags">
                  {p.tags.map((tag) => (
                    <span className="ttag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="proj-lks">
                {p.links.map((l, i) => (
                  <a href={l.href} target="_blank" rel="noreferrer" className="proj-btn" key={i}>
                    <i className={l.icon} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
