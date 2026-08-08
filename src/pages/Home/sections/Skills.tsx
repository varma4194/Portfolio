import { useEffect, useRef } from 'react';

interface TechItem {
  n: string;
  img: string;
  f: number;
}

const ROW1: TechItem[] = [
  { n: 'Java', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', f: 262 },
  { n: 'Spring Boot', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg', f: 294 },
  { n: 'Python', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', f: 330 },
  { n: 'JavaScript', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', f: 349 },
  { n: 'React', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', f: 392 },
  { n: 'Angular', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg', f: 440 },
  { n: 'Node.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', f: 466 },
  { n: 'TypeScript', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', f: 494 },
  { n: 'AWS', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg', f: 523 },
  { n: 'Docker', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', f: 587 },
  { n: 'Kubernetes', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', f: 523 },
  { n: 'Kafka', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg', f: 494 },
];
const ROW2: TechItem[] = [
  { n: 'Redis', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', f: 466 },
  { n: 'Elasticsearch', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/elasticsearch/elasticsearch-original.svg', f: 440 },
  { n: 'Jenkins', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg', f: 415 },
  { n: 'Git', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', f: 392 },
  { n: 'MySQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', f: 349 },
  { n: 'DynamoDB', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dynamodb/dynamodb-original.svg', f: 262 },
  { n: 'GCP', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg', f: 294 },
  { n: 'Grafana', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/grafana/grafana-original.svg', f: 349 },
  { n: 'Postman', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg', f: 392 },
];

let sharedAC: AudioContext | null = null;
function getAC(): AudioContext | null {
  if (sharedAC) return sharedAC;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    sharedAC = new AC();
    sharedAC.resume();
  } catch {
    sharedAC = null;
  }
  return sharedAC;
}

function playNote(freq: number, el: HTMLElement) {
  try {
    const ac = getAC();
    if (!ac) return;
    if (ac.state === 'suspended') ac.resume();
    const now = ac.currentTime;
    const master = ac.createGain();
    master.connect(ac.destination);
    const partials: [number, number][] = [
      [1, 1.0],
      [2, 0.42],
      [3, 0.19],
      [4, 0.09],
      [5, 0.04],
      [6, 0.02],
    ];
    const dur = 0.9;
    partials.forEach(([ratio, vol]) => {
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.type = 'sine';
      o.frequency.value = freq * ratio;
      const t0 = now,
        decay = dur / Math.pow(ratio, 0.85);
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(vol * 0.13, t0 + 0.002);
      g.gain.exponentialRampToValueAtTime(vol * 0.038, t0 + 0.07);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.min(decay, dur));
      o.connect(g);
      g.connect(master);
      o.start(t0);
      o.stop(t0 + dur);
    });

    const hLen = Math.floor(ac.sampleRate * 0.004);
    const hBuf = ac.createBuffer(1, hLen, ac.sampleRate);
    const hd = hBuf.getChannelData(0);
    for (let i = 0; i < hLen; i++) hd[i] = (Math.random() * 2 - 1) * (1 - i / hLen);
    const hn = ac.createBufferSource(),
      hg = ac.createGain();
    hn.buffer = hBuf;
    hg.gain.setValueAtTime(0.018, now);
    hg.gain.exponentialRampToValueAtTime(0.0001, now + 0.005);
    hn.connect(hg);
    hg.connect(master);
    hn.start(now);
  } catch {
    // audio unsupported/blocked — silently skip
  }
  el.classList.add('snd');
  setTimeout(() => el.classList.remove('snd'), 420);
}

function useTechMarquee(wrapRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    function buildRow(items: TechItem[], cls: string) {
      const row = document.createElement('div');
      row.className = `tech-marquee-row ${cls}`;
      [...items, ...items, ...items].forEach((t) => {
        const pill = document.createElement('div');
        pill.className = 'tm-pill';
        const ripple = document.createElement('div');
        ripple.className = 'tm-ripple';
        const img = document.createElement('img');
        img.className = 'tm-img';
        img.src = t.img;
        img.alt = t.n;
        img.onerror = function () {
          img.style.display = 'none';
          const fb = document.createElement('div');
          fb.style.cssText =
            'width:52px;height:52px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;color:#555';
          fb.textContent = '⬡';
          img.parentElement?.insertBefore(fb, img);
        };
        const name = document.createElement('div');
        name.className = 'tm-name';
        name.textContent = t.n;
        const note = document.createElement('div');
        note.className = 'tm-note-icon';
        note.textContent = '♪';
        pill.append(ripple, img, name, note);
        pill.addEventListener('mouseenter', () => playNote(t.f, pill));
        row.appendChild(pill);
      });
      wrap!.appendChild(row);
    }
    buildRow(ROW1, 'fwd');
    buildRow(ROW2, 'rev');

    return () => {
      wrap.innerHTML = '';
    };
  }, [wrapRef]);
}

export function Skills() {
  const wrapRef = useRef<HTMLDivElement>(null);
  useTechMarquee(wrapRef);

  return (
    <section id="skills">
      <div className="wrap skills-head">
        <div className="eyebrow rv">My Arsenal</div>
        <h2 className="sec-title rv">
          Technologies I{' '}
          <span className="rainbow">
            <span>M</span>
            <span>A</span>
            <span>S</span>
            <span>T</span>
            <span>E</span>
            <span>R</span>
          </span>
        </h2>
        <p className="sec-sub rv">The full stack I reach for to build, deploy, and monitor production systems.</p>
      </div>
      <div className="tech-marquee-wrap" id="tech-marquee-wrap" ref={wrapRef} />
      <div className="wrap">
        <div className="sound-note rv">
          <i className="fas fa-volume-up" /> Hover any icon to hear it play · Hover to pause
        </div>
      </div>
    </section>
  );
}
