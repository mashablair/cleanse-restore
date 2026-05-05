import { Injectable, inject, signal } from '@angular/core';
import { Firestore, doc, setDoc, getDoc, collection, query, where, getDocs, orderBy, limit } from '@angular/fire/firestore';
import { AuthService } from './auth.service';
import { DetoxPlan, DailyEntry } from '../models/detox-plan.model';
import { getDayNumber, getPhaseForDay, getProductsForDay } from '../models/detox-data';

@Injectable({ providedIn: 'root' })
export class DetoxPlanService {
  private firestore = inject(Firestore);
  private authService = inject(AuthService);

  readonly activePlan = signal<DetoxPlan | null>(null);
  readonly todayEntry = signal<DailyEntry | null>(null);

  /** Create a new detox plan after onboarding */
  async createPlan(planData: Omit<DetoxPlan, 'id' | 'userId' | 'createdAt' | 'isActive'>): Promise<string> {
    const user = this.authService.user();
    if (!user) throw new Error('Not authenticated');

    const planRef = doc(collection(this.firestore, `users/${user.uid}/plans`));
    const plan: DetoxPlan = {
      ...planData,
      id: planRef.id,
      userId: user.uid,
      createdAt: new Date(),
      isActive: true,
    };

    await setDoc(planRef, plan);
    this.activePlan.set(plan);
    return planRef.id;
  }

  /** Load the user's active plan */
  async loadActivePlan(): Promise<DetoxPlan | null> {
    const user = this.authService.user();
    if (!user) return null;

    const plansRef = collection(this.firestore, `users/${user.uid}/plans`);
    const q = query(plansRef, where('isActive', '==', true), orderBy('createdAt', 'desc'), limit(1));
    const snap = await getDocs(q);

    if (snap.empty) {
      this.activePlan.set(null);
      return null;
    }

    const plan = { ...snap.docs[0].data(), id: snap.docs[0].id } as DetoxPlan;
    this.activePlan.set(plan);
    return plan;
  }

  /** Get today's date string in YYYY-MM-DD format */
  getTodayString(): string {
    return new Date().toISOString().split('T')[0];
  }

  /** Load today's tracking entry */
  async loadTodayEntry(): Promise<DailyEntry | null> {
    const user = this.authService.user();
    const plan = this.activePlan();
    if (!user || !plan) return null;

    const today = this.getTodayString();
    const entryRef = doc(this.firestore, `users/${user.uid}/plans/${plan.id}/entries/${today}`);
    const snap = await getDoc(entryRef);

    if (snap.exists()) {
      const entry = snap.data() as DailyEntry;
      this.todayEntry.set(entry);
      return entry;
    }

    this.todayEntry.set(null);
    return null;
  }

  /** Save or update today's entry */
  async saveEntry(entry: DailyEntry): Promise<void> {
    const user = this.authService.user();
    const plan = this.activePlan();
    if (!user || !plan) return;

    const entryRef = doc(this.firestore, `users/${user.uid}/plans/${plan.id}/entries/${entry.date}`);
    await setDoc(entryRef, entry, { merge: true });
    this.todayEntry.set(entry);
  }

  /** Toggle a product dose completion */
  async toggleDose(productId: string): Promise<void> {
    const plan = this.activePlan();
    if (!plan) return;

    const today = this.getTodayString();
    let entry = this.todayEntry() || this.createEmptyEntry(today, plan.id!);

    if (entry.completedDoses.includes(productId)) {
      entry = { ...entry, completedDoses: entry.completedDoses.filter(id => id !== productId) };
    } else {
      entry = { ...entry, completedDoses: [...entry.completedDoses, productId] };
    }

    await this.saveEntry(entry);
  }

  /** Load entries for the last N days (for progress chart) */
  async loadRecentEntries(days: number): Promise<DailyEntry[]> {
    const user = this.authService.user();
    const plan = this.activePlan();
    if (!user || !plan) return [];

    const entries: DailyEntry[] = [];
    const today = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const entryRef = doc(this.firestore, `users/${user.uid}/plans/${plan.id}/entries/${dateStr}`);
      const snap = await getDoc(entryRef);
      if (snap.exists()) {
        entries.push(snap.data() as DailyEntry);
      }
    }

    return entries;
  }

  /** Create an empty entry template */
  createEmptyEntry(date: string, planId: string): DailyEntry {
    return {
      date,
      planId,
      completedDoses: [],
      sleepHours: 0,
      sugarIntake: 'none',
      movement: 'none',
      mood: 3,
      energy: 3,
    };
  }

  /** Utility accessors */
  getCurrentDayNumber(): number {
    const plan = this.activePlan();
    if (!plan) return 1;
    return getDayNumber(plan.startDate);
  }

  getCurrentPhase() {
    return getPhaseForDay(this.getCurrentDayNumber());
  }

  getTodayProducts() {
    const plan = this.activePlan();
    if (!plan) return [];
    return getProductsForDay(this.getCurrentDayNumber(), plan.selectedProducts);
  }
}
