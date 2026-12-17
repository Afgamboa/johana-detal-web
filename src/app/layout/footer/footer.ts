import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE_INFO } from '../../data/site-info';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly info = SITE_INFO;
  protected readonly year = new Date().getFullYear();
}
