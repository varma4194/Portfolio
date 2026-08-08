import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal() {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const tweens: gsap.core.Tween[] = [];
      const triggers: ScrollTrigger[] = [];

      gsap.utils.toArray<HTMLElement>('.rv').forEach((el) => {
        tweens.push(
          gsap.fromTo(
            el,
            { opacity: 0, y: 42 },
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: 'power3.out',
              delay: parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0,
              scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
            },
          ),
        );
      });

      gsap.utils.toArray<HTMLElement>('.ti').forEach((el, i) => {
        const isOdd = i % 2 === 0;
        tweens.push(
          gsap.fromTo(
            el,
            { opacity: 0, x: isOdd ? -36 : 36 },
            {
              opacity: 1,
              x: 0,
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 87%',
                onEnter: () => el.classList.add('on'),
                toggleActions: 'play none none none',
              },
            },
          ),
        );
      });

      const tlWrap = document.getElementById('tl-wrap');
      const tlLine = document.getElementById('tl-line');
      const tlDot = document.getElementById('tl-dot');
      if (tlWrap && tlLine) {
        triggers.push(
          ScrollTrigger.create({
            trigger: tlWrap,
            start: 'top 62%',
            end: 'bottom 62%',
            onUpdate: (self) => {
              const pct = self.progress * 100;
              tlLine.style.height = pct + '%';
              if (tlDot) {
                const pxH = self.progress * tlWrap.offsetHeight;
                if (pxH > 4) {
                  tlDot.style.display = 'block';
                  tlDot.style.top = Math.max(0, pxH - 7) + 'px';
                } else {
                  tlDot.style.display = 'none';
                }
              }
            },
          }),
        );
      }

      tweens.push(
        gsap.fromTo(
          '#tech-marquee-wrap',
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: { trigger: '#tech-marquee-wrap', start: 'top 88%', toggleActions: 'play none none none' },
          },
        ),
      );

      (window as unknown as { __homeScrollCleanup?: () => void }).__homeScrollCleanup = () => {
        tweens.forEach((t) => t.kill());
        triggers.forEach((t) => t.kill());
      };
    }, 2800);

    return () => {
      clearTimeout(timer);
      const w = window as unknown as { __homeScrollCleanup?: () => void };
      w.__homeScrollCleanup?.();
      w.__homeScrollCleanup = undefined;
    };
  }, []);
}
