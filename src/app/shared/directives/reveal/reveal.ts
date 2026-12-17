import { DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

// Muestra el elemento con una animación cuando entra en pantalla al hacer scroll.
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[class.revealed]': 'visible()',
  },
})
export class Reveal {
  protected readonly visible = signal(false);

  constructor() {
    if (typeof IntersectionObserver === 'undefined') {
      this.visible.set(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.visible.set(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(inject<ElementRef<HTMLElement>>(ElementRef).nativeElement);
    inject(DestroyRef).onDestroy(() => observer.disconnect());
  }
}
