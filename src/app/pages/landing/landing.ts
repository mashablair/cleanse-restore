import { Component, AfterViewInit, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AccordionComponent, FaqItem } from '../../components/accordion/accordion';

interface Phase {
  numeral: string;
  name: string;
  days: string;
  blurb: string;
  mood: string;
  icon: 'sprig' | 'droplet' | 'leaf';
}

interface Feature {
  title: string;
  body: string;
  icon: 'sun' | 'heart' | 'book' | 'cycle';
}

interface Step {
  num: string;
  title: string;
  body: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, AccordionComponent],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class LandingComponent implements AfterViewInit {
  private host = inject(ElementRef);
  private scroller = inject(ViewportScroller);
  private route = inject(ActivatedRoute);

  readonly phases: Phase[] = [
    { numeral: 'I',  name: 'Activate', days: '1 — 10',
      blurb: 'Lay the foundation. Nourish your gut, fuel detox enzymes, and support daily elimination.',
      mood: 'foundation', icon: 'sprig' },
    { numeral: 'II', name: 'Cleanse',  days: '11 — 20',
      blurb: 'Clear what doesn\u2019t serve you. Sweep out harmful microbes and make space for beneficial bacteria.',
      mood: 'release', icon: 'droplet' },
    { numeral: 'III',name: 'Renew',    days: '21 — 30',
      blurb: 'Protect and repair. Support cellular renewal so your results last well beyond thirty days.',
      mood: 'restoration', icon: 'leaf' },
  ];

  readonly features: Feature[] = [
    { title: 'Daily Product Schedule', body: 'Know exactly what to take, when, at every phase. The app remembers so you don\u2019t have to.', icon: 'sun' },
    { title: 'Lifestyle Trackers',     body: 'Log sleep, movement, sugar, mood, and energy in under a minute \u2014 no streaks, no guilt.',         icon: 'heart' },
    { title: 'Phase Education',        body: 'Understand what\u2019s happening in your body and why. Short, calm reads \u2014 no jargon.',         icon: 'book' },
    { title: 'Quarterly Reset',        body: 'Schedule your next cleanse so it becomes a healthy rhythm, four times a year.',                  icon: 'cycle' },
  ];

  readonly steps: Step[] = [
    { num: '01', title: 'Pick your start date',     body: 'Tomorrow, the new moon, or the first of the quarter \u2014 choose what feels right.' },
    { num: '02', title: 'Confirm your products',    body: 'Tell us what you have on hand. We\u2019ll fit the schedule to your kit.' },
    { num: '03', title: 'Get your live dashboard',  body: 'Daily check-ins, gentle reminders, a record of how you feel.' },
  ];

  readonly faqItems: FaqItem[] = [
    { question: 'Is this cleanse safe for me?',
      answer: 'The protocol is designed to be gentle \u2014 built for healthy adults looking for a quarterly reset. If you have existing conditions or take medication, check in with your doctor first. The companion app is informational; it doesn\u2019t replace medical guidance.' },
    { question: 'How gentle is this? Will it disrupt my daily life?',
      answer: 'Most people continue working, parenting, exercising, and socializing through all 30 days. There\u2019s no juice fasting, no severe restriction. The protocol works alongside ordinary meals.' },
    { question: 'What products do I need?',
      answer: 'The Cleanse & Restore Kit, plus a couple of essentials (Lemon, Castor Oil) that are optional. The app lets you check off what you have and adjusts the schedule accordingly.' },
    { question: 'How often should I do this cleanse?',
      answer: 'Quarterly is the recommended rhythm \u2014 once each season. The app schedules your next reset automatically so you don\u2019t have to remember.' },
    { question: 'Can I start the cleanse at any time?',
      answer: 'Yes. Pick any day that feels right and the schedule recalculates. We\u2019ll suggest start dates that align with weekends if you prefer to ease in.' },
  ];

  ngAfterViewInit() {
    this.route.fragment.subscribe((frag) => {
      if (frag) setTimeout(() => this.scroller.scrollToAnchor(frag), 100);
    });

    const els = this.host.nativeElement.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el: Element) => io.observe(el));
  }
}
