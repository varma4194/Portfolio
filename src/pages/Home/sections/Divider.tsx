import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const RIB1 = [
  'Full Stack Engineer',
  'Problem Solver',
  'Performance Optimizer',
  'Microservices Architect',
  'API Designer',
  'Open Source Contributor',
];
const RIB2 = [
  'Spring Boot Expert',
  'React Developer',
  'Kafka Integrator',
  '5+ Years Experience',
  '2× AWS Certified',
  'Distributed Systems',
  'Hackathon Winner',
];

function RibbonRow({ id, items, className }: { id: string; items: string[]; className: string }) {
  const tripled = [...items, ...items, ...items];
  return (
    <div className={className} id={id}>
      {tripled.map((text, i) => (
        <span className="rib-item" key={i}>
          <span className="rib-dot" />
          {text}
        </span>
      ))}
    </div>
  );
}

function useRibbonCollision(sectionRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const o1 = sec.querySelector<HTMLElement>('.rib-o1');
    const o2 = sec.querySelector<HTMLElement>('.rib-o2');
    if (!o1 || !o2) return;

    function setOffscreen() {
      const W = window.innerWidth;
      gsap.set(o1, { x: -W, skewX: -2 });
      gsap.set(o2, { x: W, skewX: 2 });
    }
    setOffscreen();

    const trigger = ScrollTrigger.create({
      trigger: sec,
      start: 'top 78%',
      once: true,
      onEnter: () => {
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set([o1, o2], { skewX: 0 });
            sec.classList.add('collided');
          },
        });
        tl.to(o1, { x: 0, duration: 1.05, ease: 'expo.out' }, 0)
          .to(o2, { x: 0, duration: 1.05, ease: 'expo.out' }, 0)
          .to(sec, { filter: 'brightness(1.55)', duration: 0.1, ease: 'power2.in' }, 0.88)
          .to(sec, { filter: 'brightness(1)', duration: 0.35, ease: 'power2.out' }, 0.98);
      },
    });

    return () => trigger.kill();
  }, [sectionRef]);
}

export function Divider() {
  const ribbonSectionRef = useRef<HTMLDivElement>(null);
  useRibbonCollision(ribbonSectionRef);

  return (
    <section id="divider-section">
      <div className="wrap">
        <div className="divider-label rv">The Full Picture</div>
        <h2 className="divider-heading rv">
          Built to <span className="gr">Scale.</span> Designed to <span className="gr">Last.</span>
        </h2>
        <p className="divider-sub rv">Two things define how I work — what I build and how I think about it.</p>
      </div>
      <div className="divider-cards rv">
        <div className="div-card">
          <div className="div-card-num">01</div>
          <div className="div-card-tag">What I Build</div>
          <h3>Distributed systems that don&apos;t break under pressure</h3>
          <p>
            From Kafka-driven event pipelines to Spring Batch jobs processing millions of records — I
            architect for reliability, observability, and scale. The system should keep working even
            when something goes wrong.
          </p>
          <div className="div-card-pills">
            <span className="div-pill">Microservices</span>
            <span className="div-pill">Event-Driven</span>
            <span className="div-pill">Cloud-Native</span>
            <span className="div-pill">REST APIs</span>
            <span className="div-pill">CI/CD</span>
            <span className="div-pill">Observability</span>
          </div>
        </div>
        <div className="div-card">
          <div className="div-card-num">02</div>
          <div className="div-card-tag">How I Think</div>
          <h3>Clean code, owned problems, real impact</h3>
          <p>
            I don&apos;t just write code — I own the feature from schema design to deployed UI. I care
            about maintainability, test coverage, and systems that are easy to understand six months
            later. Products should feel good to use.
          </p>
          <div className="div-card-pills">
            <span className="div-pill">Full Ownership</span>
            <span className="div-pill">TDD / BDD</span>
            <span className="div-pill">Clean Architecture</span>
            <span className="div-pill">Agile</span>
            <span className="div-pill">Code Reviews</span>
            <span className="div-pill">Documentation</span>
          </div>
        </div>
      </div>
      <div id="ribbon-section" ref={ribbonSectionRef}>
        <div className="rib-outer rib-o1">
          <RibbonRow id="rib1" items={RIB1} className="rib-row rib1" />
        </div>
        <div className="rib-outer rib-o2">
          <RibbonRow id="rib2" items={RIB2} className="rib-row rib2" />
        </div>
      </div>
    </section>
  );
}
