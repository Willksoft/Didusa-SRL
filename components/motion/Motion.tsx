'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Animación con GSAP: cada sección entra de forma distinta.
 * - Se carga después de que la página es interactiva (no compite con el LCP).
 * - Con "reducir movimiento" no se anima nada y todo queda visible.
 * - Solo se esconde lo que está por debajo del pliegue; el HTML del servidor siempre trae todo el contenido.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const restore: Array<() => void> = [];
      const ctx = gsap.context(() => {
        const main = document.getElementById('contenido');
        if (!main) return;
        const q = (root: ParentNode, sel: string) => Array.from(root.querySelectorAll<HTMLElement>(sel));
        // Solo se animan las secciones que aún están por debajo de la pantalla: lo que ya se ve no desaparece para reaparecer
        const ahead = (el: HTMLElement | null) => (el && el.getBoundingClientRect().top > window.innerHeight * 0.9 ? el : null);
        const sec = (id: string) => ahead(main.querySelector<HTMLElement>(`[aria-labelledby="${id}"]`));
        const enter = (trigger: Element, vars: Partial<ScrollTrigger.Vars> = {}) => ({
          scrollTrigger: { trigger, start: 'top 82%', once: true, ...vars },
        });

        /** Divide un título en palabras que suben desde una máscara. */
        const words = (el: HTMLElement | null) => {
          if (!el || el.children.length > 0) return [] as HTMLElement[];
          const original = el.innerHTML;
          const text = el.textContent || '';
          el.innerHTML = text.split(/\s+/).filter(Boolean)
            .map((w) => `<span style="display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em"><span data-w style="display:inline-block">${w}</span></span>`)
            .join(' ');
          restore.push(() => { el.innerHTML = original; });
          return q(el, '[data-w]');
        };

        const headings = (root: HTMLElement) => {
          const h = root.querySelector<HTMLElement>('h2');
          const w = words(h);
          if (w.length) gsap.from(w, { yPercent: 110, duration: 0.9, stagger: 0.06, ease: 'power4.out', ...enter(root) });
        };

        // ---- Hero: la foto se desplaza más despacio que la página
        const hero = main.querySelector<HTMLElement>('section[aria-roledescription="carrusel"]');
        if (hero) {
          q(hero, '.hero-img').forEach((img) =>
            gsap.to(img, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } }));
        }

        // ---- Marcas: los logos aparecen uno a uno con un enfoque suave
        const brands = sec('brands-title');
        if (brands) {
          gsap.from(q(brands, 'img'), { opacity: 0, scale: 0.8, filter: 'blur(8px)', duration: 0.9, stagger: 0.08, ease: 'power3.out', ...enter(brands, { start: 'top 90%' }) });
        }

        // ---- Nosotros: titular por palabras, foto que se destapa de izquierda a derecha, ficha en cascada
        const about = sec('about-title');
        if (about) {
          headings(about);
          const frame = about.querySelector<HTMLElement>('.chamfer');
          if (frame) {
            gsap.from(frame, { clipPath: 'inset(0 100% 0 0)', duration: 1.3, ease: 'power4.inOut', ...enter(frame) });
            const img = frame.querySelector('img');
            if (img) gsap.from(img, { scale: 1.35, duration: 1.8, ease: 'power3.out', ...enter(frame) });
          }
          gsap.from(q(about, 'dl > div'), { x: 40, opacity: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out', ...enter(q(about, 'dl')[0]) });
          gsap.from(q(about, 'p, a'), { y: 24, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out', ...enter(about, { start: 'top 70%' }) });
        }

        // ---- Servicios: filas que entran desde la izquierda y fotos con paralaje
        const services = sec('services-title');
        if (services) {
          headings(services);
          q(services, 'ul > li').forEach((li) => {
            gsap.from(li, { x: -70, opacity: 0, duration: 0.9, ease: 'power3.out', ...enter(li, { start: 'top 88%' }) });
            const img = li.querySelector('img');
            if (img) gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: li, start: 'top bottom', end: 'bottom top', scrub: true } });
          });
        }

        // ---- Por qué elegirnos: fichas que giran hacia arriba
        const why = sec('why-title');
        if (why) {
          headings(why);
          gsap.set(why, { perspective: 900 });
          gsap.from(q(why, 'li'), { rotationX: -70, y: 50, opacity: 0, transformOrigin: '50% 0%', duration: 0.9, stagger: 0.1, ease: 'back.out(1.4)', ...enter(why, { start: 'top 65%' }) });
          gsap.from(q(why, 'svg'), { rotate: -180, scale: 0, duration: 0.9, stagger: 0.1, ease: 'back.out(2)', ...enter(why, { start: 'top 65%' }) });
        }

        // ---- Jamaica (oscura): fondo con paralaje y texto que entra desde la derecha
        const jm = sec('jm-title');
        if (jm) {
          q(jm, 'img').forEach((img) => gsap.fromTo(img, { yPercent: -10, scale: 1.1 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: jm, start: 'top bottom', end: 'bottom top', scrub: true } }));
          headings(jm);
          gsap.from(q(jm, 'p, a, dl > div'), { x: 60, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', ...enter(jm, { start: 'top 65%' }) });
        }

        // ---- Proceso: la línea del ducto se dibuja y cada fase se destapa en orden
        const process = sec('process-title');
        if (process) {
          headings(process);
          const steps = q(process, 'ol > li');
          gsap.from(steps, { clipPath: 'inset(0 100% 0 0)', opacity: 0, duration: 1, stagger: 0.28, ease: 'power3.inOut', ...enter(process, { start: 'top 60%' }) });
          steps.forEach((li) => {
            const n = li.querySelector<HTMLElement>('p');
            if (n) gsap.from(n, { yPercent: 60, opacity: 0, duration: 0.8, ease: 'power3.out', ...enter(li, { start: 'top 80%' }) });
          });
        }

        // ---- Proyectos: cada foto se destapa hacia arriba y se mueve con el scroll
        const projects = sec('projects-title');
        if (projects) {
          headings(projects);
          q(projects, 'ul > li').forEach((li, i) => {
            const frame = li.querySelector<HTMLElement>('.chamfer');
            const img = li.querySelector<HTMLElement>('img');
            if (img) img.classList.remove('reveal-clip');
            if (frame) gsap.from(frame, { clipPath: 'inset(100% 0 0 0)', duration: 1.1, ease: 'power4.inOut', ...enter(li, { start: 'top 88%' }) });
            if (img) gsap.fromTo(img, { yPercent: -7, scale: 1.12 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: li, start: 'top bottom', end: 'bottom top', scrub: true } });
            gsap.from(q(li, 'p, h3'), { y: 28, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 + (i % 3) * 0.05, ...enter(li, { start: 'top 80%' }) });
          });
        }

        // ---- Franja de llamada: el titular escala y el botón rebota
        const cta = sec('cta-title');
        if (cta) {
          gsap.from(q(cta, 'h2'), { scale: 0.9, y: 40, opacity: 0, duration: 1, ease: 'power4.out', ...enter(cta) });
          gsap.from(q(cta, 'a'), { scale: 0.6, opacity: 0, duration: 0.8, ease: 'elastic.out(1,0.6)', delay: 0.3, ...enter(cta) });
        }

        // ---- Preguntas: cada pregunta se abre paso desde abajo
        const faq = sec('faq-title');
        if (faq) {
          headings(faq);
          gsap.from(q(faq, 'details'), { y: 36, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out', ...enter(faq, { start: 'top 65%' }) });
        }

        // ---- Noticias: filas que se deslizan desde la derecha
        const news = sec('news-title');
        if (news) {
          headings(news);
          gsap.from(q(news, 'ul > li'), { x: 80, opacity: 0, duration: 0.9, stagger: 0.14, ease: 'power3.out', ...enter(news, { start: 'top 70%' }) });
        }

        // ---- Mapa: se abre como un círculo desde el centro
        const map = ahead(main.querySelector<HTMLElement>('section[aria-label="Ubicación"]'));
        if (map) {
          const box = map.querySelector<HTMLElement>('.wrap > div');
          if (box) gsap.from(box, { clipPath: 'circle(0% at 50% 50%)', duration: 1.4, ease: 'power3.inOut', ...enter(box, { start: 'top 85%' }) });
        }

        // ---- Cierre: titular por palabras y botones que suben
        const bottom = sec('urgent-title');
        if (bottom) {
          const w = words(bottom.querySelector<HTMLElement>('h2'));
          if (w.length) gsap.from(w, { yPercent: 110, duration: 0.9, stagger: 0.07, ease: 'power4.out', ...enter(bottom) });
          gsap.from(q(bottom, 'p, a'), { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.25, ...enter(bottom) });
        }

        // ---- Páginas interiores: los bloques de cada sección entran con una subida escalonada
        if (!main.querySelector('section[aria-roledescription="carrusel"]')) {
          q(main, ':scope > section.fit').forEach((s) => {
            if (s.getAttribute('aria-labelledby') === 'urgent-title' || !ahead(s)) return;
            gsap.from(q(s, ':scope > .wrap > *'), { y: 44, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', ...enter(s, { start: 'top 85%' }) });
          });
        }

        // Las imágenes cargan después: se recalculan las posiciones
        window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
        ScrollTrigger.refresh();
      }, document.body);

      revert = () => { ctx.revert(); restore.forEach((fn) => fn()); };
    };

    // GSAP se descarga en la primera interacción (scroll, toque, tecla) o, como máximo, a los 6 s:
    // así no compite con la carga inicial ni con el LCP.
    const events: Array<keyof WindowEventMap> = ['scroll', 'pointerdown', 'keydown', 'touchstart', 'wheel'];
    let began = false;
    const begin = () => {
      if (began) return;
      began = true;
      events.forEach((e) => window.removeEventListener(e, begin));
      window.clearTimeout(timer);
      start();
    };
    events.forEach((e) => window.addEventListener(e, begin, { passive: true, once: true }));
    const timer = window.setTimeout(begin, 6000);

    return () => {
      cancelled = true;
      events.forEach((e) => window.removeEventListener(e, begin));
      window.clearTimeout(timer);
      revert?.();
    };
  }, [pathname]);

  return null;
}
