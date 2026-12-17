import { DestroyRef, Directive, ElementRef, inject } from '@angular/core';

// Reproduce el video en silencio mientras está visible y lo pausa al salir de pantalla.
@Directive({ selector: 'video[appAutoplayInView]' })
export class AutoplayInView {
  constructor() {
    const video = inject<ElementRef<HTMLVideoElement>>(ElementRef).nativeElement;
    video.muted = true;

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    inject(DestroyRef).onDestroy(() => observer.disconnect());
  }
}
