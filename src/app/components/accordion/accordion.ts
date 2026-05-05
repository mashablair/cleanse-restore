import { Component, Input } from '@angular/core';

export interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-accordion',
  standalone: true,
  imports: [],
  templateUrl: './accordion.html',
  styleUrl: './accordion.css',
})
export class AccordionComponent {
  @Input() items: FaqItem[] = [];
  @Input() initialOpen = 0;

  openIndex = 0;

  ngOnInit() {
    this.openIndex = this.initialOpen;
  }

  toggle(index: number) {
    this.openIndex = this.openIndex === index ? -1 : index;
  }
}
