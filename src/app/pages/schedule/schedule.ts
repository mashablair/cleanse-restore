import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHASES, ALL_PRODUCTS, getPhaseForDay } from '../../models/detox-data';
import { PhaseInfo, DetoxProduct } from '../../models/detox-plan.model';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './schedule.html',
  styleUrl: './schedule.css'
})
export class ScheduleComponent {
  phases = PHASES;
  days: { day: number; phase: PhaseInfo; products: DetoxProduct[] }[] = [];

  constructor() {
    for (let d = 1; d <= 30; d++) {
      const phase = getPhaseForDay(d);
      this.days.push({
        day: d,
        phase,
        products: phase.products,
      });
    }
  }

  getPhaseClass(phase: string): string {
    return `phase-${phase}`;
  }
}
