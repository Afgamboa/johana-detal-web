import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WHATSAPP_URL } from '../../../data/site-info';

@Component({
  selector: 'app-whatsapp-float',
  templateUrl: './whatsapp-float.html',
  styleUrl: './whatsapp-float.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappFloat {
  protected readonly url = WHATSAPP_URL;
}
