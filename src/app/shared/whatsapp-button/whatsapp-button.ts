import { Component } from '@angular/core';
import { siteData } from '../../core/site-data';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [],
  templateUrl: './whatsapp-button.html',
  styleUrl: './whatsapp-button.css',
})
export class WhatsappButtonComponent {
  siteData = siteData;
}
