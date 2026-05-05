export type DetoxPhase = 'activate' | 'cleanse' | 'renew';

export interface DetoxProduct {
  id: string;
  name: string;
  timeOfDay: 'morning' | 'midday' | 'evening';
  phase: DetoxPhase | 'all';
  description: string;
}

export interface DetoxPlan {
  id?: string;
  userId: string;
  startDate: string; // ISO date string
  selectedProducts: string[]; // product IDs
  goals: string[];
  sleepBaseline: string;
  sugarBaseline: string;
  movementBaseline: string;
  createdAt: Date;
  isActive: boolean;
}

export interface DailyEntry {
  date: string; // ISO date string (YYYY-MM-DD)
  planId: string;
  completedDoses: string[]; // product IDs checked off
  sleepHours: number;
  sugarIntake: 'none' | 'low' | 'high';
  movement: 'none' | 'gentle' | '30+min';
  mood: number; // 1-5
  energy: number; // 1-5
  notes?: string;
}

/** Static schedule data for each phase */
export interface PhaseInfo {
  phase: DetoxPhase;
  name: string;
  dayRange: string;
  startDay: number;
  endDay: number;
  description: string;
  focus: string;
  products: DetoxProduct[];
}
