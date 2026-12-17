import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE_INFO, WHATSAPP_URL } from '../../data/site-info';
import { AutoplayInView } from '../../shared/directives/autoplay-in-view/autoplay-in-view';
import { Reveal } from '../../shared/directives/reveal/reveal';

@Component({
  selector: 'app-home',
  imports: [NgOptimizedImage, Reveal, AutoplayInView],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly info = SITE_INFO;
  protected readonly whatsappUrl = WHATSAPP_URL(SITE_INFO.contact.whatsappMessage);
  protected readonly copies = [false, true];

  protected scrollTo(event: Event, id: string): void {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
