import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AccordionComponent } from '../../components/accordion/accordion';
import { FAQ_ITEMS } from '../../models/detox-data';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, AccordionComponent],
  templateUrl: './landing.html',
  styleUrl: './landing.css'
})
export class LandingComponent {
  faqItems = FAQ_ITEMS.slice(0, 5);
}
