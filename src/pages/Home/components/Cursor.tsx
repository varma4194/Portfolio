import { useEffect } from 'react';

export function Cursor() {
  useEffect(() => {
    const cur = document.getElementById('cursor');
    const ring = document.getElementById('cursor-ring');
    if (!cur || !ring) return;
    document.body.classList.add('cursor-none');
    let mx = -100,
      my = -100,
      rx = -100,
      ry = -100;
    let raf = 0;

    function onMove(e: MouseEvent) {
      mx = e.clientX;
      my = e.clientY;
      cur!.style.left = mx + 'px';
      cur!.style.top = my + 'px';
    }
    document.addEventListener('mousemove', onMove);

    function anim() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring!.style.left = rx + 'px';
      ring!.style.top = ry + 'px';
      raf = requestAnimationFrame(anim);
    }
    raf = requestAnimationFrame(anim);

    function attach() {
      document.querySelectorAll('a,button,.ni,.tm-pill,.proj-item,.cred-card,.bf,.bg,.cmd-item,.div-card').forEach((el) => {
        el.addEventListener('mouseenter', enter);
        el.addEventListener('mouseleave', leave);
      });
    }
    function enter() {
      document.body.classList.add('cg');
    }
    function leave() {
      document.body.classList.remove('cg');
    }
    const timer = window.setTimeout(attach, 100);

    return () => {
      document.body.classList.remove('cursor-none');
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      document.querySelectorAll('a,button,.ni,.tm-pill,.proj-item,.cred-card,.bf,.bg,.cmd-item,.div-card').forEach((el) => {
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mouseleave', leave);
      });
    };
  }, []);

  return (
    <>
      <div id="cursor" />
      <div id="cursor-ring" />
    </>
  );
}
