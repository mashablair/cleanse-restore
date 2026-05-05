import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  readonly columns = [
    { title: 'Product',  items: [
      { label: 'The Phases',     link: '/',         fragment: 'phases'   },
      { label: 'Features',       link: '/',         fragment: 'features' },
      { label: 'Sample Schedule',link: '/schedule', fragment: null       },
    ]},
    { title: 'Support', items: [
      { label: 'FAQ',     link: '/faq', fragment: null },
      { label: 'Contact', link: '/faq', fragment: null },
      { label: 'Privacy', link: '/',    fragment: null },
      { label: 'Terms',   link: '/',    fragment: null },
    ]},
    { title: 'Connect', items: [
      { label: 'Newsletter',    link: '/',      fragment: null },
      { label: 'Member Log In', link: '/login', fragment: null },
    ]},
  ];
}
