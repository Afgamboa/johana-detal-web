import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SITE_INFO, WHATSAPP_URL } from '../../data/site-info';
import { Reveal } from '../../shared/directives/reveal/reveal';

const SWIPE_THRESHOLD = 50;

@Component({
  selector: 'app-services',
  imports: [NgOptimizedImage, Reveal],
  templateUrl: './services.html',
  styleUrl: './services.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services {
  protected readonly info = SITE_INFO;
  protected readonly index = signal(0);
  protected readonly offset = computed(() => `translateX(${-100 * this.index()}%)`);
  protected readonly whatsappUrl = computed(() =>
    WHATSAPP_URL(this.info.services[this.index()].whatsappMessage),
  );

  private readonly total = this.info.services.length;
  private pointerStart: number | null = null;

  protected next(): void {
    this.index.update((i) => (i + 1) % this.total);
  }

  protected prev(): void {
    this.index.update((i) => (i - 1 + this.total) % this.total);
  }

  protected go(i: number): void {
    this.index.set(i);
  }

  protected onPointerDown(event: PointerEvent): void {
    this.pointerStart = event.clientX;
  }

  protected onPointerUp(event: PointerEvent): void {
    if (this.pointerStart === null) return;
    const delta = event.clientX - this.pointerStart;
    this.pointerStart = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    if (delta < 0) this.next();
    else this.prev();
  }
}
