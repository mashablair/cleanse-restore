import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DetoxPlanService } from '../../services/detox-plan.service';
import { DetoxProduct, DailyEntry, PhaseInfo } from '../../models/detox-plan.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  authService = inject(AuthService);
  planService = inject(DetoxPlanService);

  dayNumber = signal(1);
  phase = signal<PhaseInfo | null>(null);
  todayProducts = signal<DetoxProduct[]>([]);
  entry = signal<DailyEntry | null>(null);
  recentEntries = signal<DailyEntry[]>([]);
  loading = signal(true);
  trackingSaved = signal(false);

  // Tracking form
  sleepHours = 7;
  sugarIntake: 'none' | 'low' | 'high' = 'none';
  movement: 'none' | 'gentle' | '30+min' = 'none';
  mood = 3;
  energy = 3;

  moodLabels = ['😔', '😐', '🙂', '😊', '✨'];
  energyLabels = ['Very Low', 'Low', 'Moderate', 'Good', 'Great'];

  async ngOnInit() {
    try {
      await this.planService.loadActivePlan();
      await this.planService.loadTodayEntry();

      this.dayNumber.set(this.planService.getCurrentDayNumber());
      this.phase.set(this.planService.getCurrentPhase());
      this.todayProducts.set(this.planService.getTodayProducts());

      const existing = this.planService.todayEntry();
      if (existing) {
        this.entry.set(existing);
        this.sleepHours = existing.sleepHours || 7;
        this.sugarIntake = existing.sugarIntake || 'none';
        this.movement = existing.movement || 'none';
        this.mood = existing.mood || 3;
        this.energy = existing.energy || 3;
      }

      const recent = await this.planService.loadRecentEntries(7);
      this.recentEntries.set(recent);
    } catch (err) {
      console.error('Error loading dashboard:', err);
    } finally {
      this.loading.set(false);
    }
  }

  get userName(): string {
    return this.authService.user()?.displayName || 'there';
  }

  get progressPercent(): number {
    return Math.round((this.dayNumber() / 30) * 100);
  }

  isDoseCompleted(productId: string): boolean {
    const e = this.entry();
    return e ? e.completedDoses.includes(productId) : false;
  }

  get completedCount(): number {
    const e = this.entry();
    return e ? e.completedDoses.length : 0;
  }

  async toggleDose(productId: string) {
    await this.planService.toggleDose(productId);
    this.entry.set(this.planService.todayEntry());
  }

  async saveTracking() {
    const plan = this.planService.activePlan();
    if (!plan) return;

    const today = this.planService.getTodayString();
    const current = this.entry() || this.planService.createEmptyEntry(today, plan.id!);

    const updated: DailyEntry = {
      ...current,
      sleepHours: this.sleepHours,
      sugarIntake: this.sugarIntake,
      movement: this.movement,
      mood: this.mood,
      energy: this.energy,
    };

    await this.planService.saveEntry(updated);
    this.entry.set(updated);
    this.trackingSaved.set(true);
    setTimeout(() => this.trackingSaved.set(false), 2000);
  }

  getBarHeight(entry: DailyEntry): number {
    const doseScore = entry.completedDoses.length > 0 ? 40 : 0;
    const moodScore = (entry.mood / 5) * 30;
    const energyScore = (entry.energy / 5) * 30;
    return Math.min(100, doseScore + moodScore + energyScore);
  }

  getBarLabel(entry: DailyEntry): string {
    const date = new Date(entry.date + 'T12:00:00');
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  }
}
