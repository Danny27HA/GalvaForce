import { Component } from '@angular/core';
import { siteData } from '../../core/site-data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  siteData = siteData;
}
