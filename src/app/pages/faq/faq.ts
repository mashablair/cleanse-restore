import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AccordionComponent } from '../../components/accordion/accordion';
import { FAQ_ITEMS } from '../../models/detox-data';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [RouterLink, AccordionComponent],
  templateUrl: './faq.html',
  styleUrl: './faq.css'
})
export class FaqComponent {
  faqItems = FAQ_ITEMS;
}
