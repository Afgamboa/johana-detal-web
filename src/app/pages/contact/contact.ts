import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE_INFO, WHATSAPP_URL } from '../../data/site-info';
import { Reveal } from '../../shared/directives/reveal/reveal';

@Component({
  selector: 'app-contact',
  imports: [Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly info = SITE_INFO;
  protected readonly whatsappUrl = WHATSAPP_URL(SITE_INFO.contact.whatsappMessage);
}
