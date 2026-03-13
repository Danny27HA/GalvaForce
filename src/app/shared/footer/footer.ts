import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteData } from '../../core/site-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  siteData = siteData;
}
