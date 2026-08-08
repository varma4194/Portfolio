interface TimelineItem {
  date: string;
  contractBadge?: boolean;
  role: string;
  company: string;
  companyMeta: string;
  desc: React.ReactNode;
  tags: string[];
}

const ITEMS: TimelineItem[] = [
  {
    date: 'MAR 2026 — PRESENT',
    role: 'Senior Associate Engineer',
    company: 'Equinix',
    companyMeta: 'Individual Contributor · San Jose, CA',
    desc: (
      <>
        Converted to full-time as a Senior Associate Engineer — Individual Contributor on the{' '}
        <strong style={{ color: 'var(--ink)' }}>Global Network Console</strong> team. Collaborate with
        cross-functional teams to design and implement solutions for reserving and provisioning Fabric
        Virtual Connections (VCs). Leading the design of a distributed locking mechanism using Redis to
        eliminate race conditions in concurrent VC provisioning workflows, ensuring consistency and
        reliability at high throughput.
      </>
    ),
    tags: ['Java', 'Spring Boot', 'Redis Distributed Lock', 'React', 'Grafana', 'WebSockets', 'Slack API'],
  },
  {
    date: 'FEB 2025 — MAR 2026',
    contractBadge: true,
    role: 'Full Stack Engineer',
    company: 'Equinix',
    companyMeta: 'via Amiseq · San Jose, CA',
    desc: (
      <>
        Owned backend services for core network provisioning — Java, Spring Boot, REST APIs at scale.
        Built Spring Batch jobs handling millions of records. Architected a configurable validation
        engine that cut processing errors significantly. Event-driven async with Kafka &amp; RabbitMQ.
        Temporal Workflows for product provisioning with retry/failure handling. Redis caching and
        Elasticsearch query optimization for latency reduction. Built Grafana dashboards surfacing API
        traffic patterns and granular telemetry across critical provisioning touch points — giving the
        team real-time visibility into system health, latency spikes, and failure hotspots.
      </>
    ),
    tags: ['Java', 'Spring Boot', 'Spring Batch', 'Kafka', 'RabbitMQ', 'Temporal', 'Redis', 'Elasticsearch', 'Grafana'],
  },
  {
    date: 'JUN 2023 — FEB 2025',
    role: 'Application Developer',
    company: 'University of Maryland',
    companyMeta: 'Graduate Assistant · Baltimore, MD',
    desc: 'Java microservices and REST APIs with Spring Boot for research projects. ReactJS dashboards for internal tools, Kafka pub/sub messaging, AWS integration POCs. Explored Circuit Breaker and API Gateway patterns hands-on. API documentation with Swagger the team actually used.',
    tags: ['Java', 'Spring Boot', 'ReactJS', 'Kafka', 'AWS', 'Swagger'],
  },
  {
    date: 'NOV 2020 — AUG 2022',
    role: 'App Development Engineer',
    company: 'Tata Consultancy Services',
    companyMeta: 'India',
    desc: 'Led the full invoicing application — Angular + Spring Boot. Custom auditing with Hibernate/JPA and PL/SQL on Oracle, improved transaction efficiency 30–50%. Kafka microservices, ReactJS UI, automated CI/CD with Gradle and Jenkins.',
    tags: ['Angular', 'ReactJS', 'Spring Boot', 'Kafka', 'Oracle', 'Hibernate/JPA', 'Jenkins', 'Gradle'],
  },
  {
    date: 'APR 2020 — OCT 2020',
    role: 'Software Engineer',
    company: 'IT Services Company',
    companyMeta: 'India · Start of Career',
    desc: 'First professional role — got hands dirty building Java-based backend modules and REST APIs as part of an enterprise application team. Worked across microservices, picked up Spring framework fundamentals, and learned what production-grade code actually looks like under real deadlines.',
    tags: ['Java', 'Spring', 'REST APIs', 'Microservices', 'Maven'],
  },
];

export function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="eyebrow rv">Experience</div>
        <div className="sec-title rv">
          The <span className="gr">Journey</span> So Far
        </div>
        <p className="sec-sub rv">Five years building real systems, shipping real products.</p>
        <div className="tl-zigzag" id="tl-wrap">
          <div id="tl-line" />
          <div id="tl-dot" />
          {ITEMS.map((item) => (
            <div className="ti" key={item.date}>
              <div className="tdot" />
              <div className="tdate">
                {item.date}
                {item.contractBadge && (
                  <>
                    {' '}
                    <span
                      style={{
                        background: 'rgba(255,107,53,0.1)',
                        color: 'var(--o)',
                        fontFamily: "'JetBrains Mono',monospace",
                        fontSize: '0.62rem',
                        padding: '2px 8px',
                        borderRadius: '100px',
                        border: '1px solid rgba(255,107,53,0.2)',
                      }}
                    >
                      Contract
                    </span>
                  </>
                )}
              </div>
              <div className="trole">
                <span className="gr">{item.role}</span>
              </div>
              <div className="tco">
                {item.company} <span className="tm">· {item.companyMeta}</span>
              </div>
              <p className="tdesc">{item.desc}</p>
              <div className="ttags">
                {item.tags.map((tag) => (
                  <span className="ttag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
