import { DetoxProduct, PhaseInfo } from './detox-plan.model';

/** All doTERRA products in the Cleanse & Restore kit */
export const ALL_PRODUCTS: DetoxProduct[] = [
  { id: 'vmg', name: 'VMG+ (Vitality Metabolic Guard)', timeOfDay: 'morning', phase: 'all', description: 'Supports metabolic health and cellular vitality.' },
  { id: 'eo-mega', name: 'EO Mega+', timeOfDay: 'morning', phase: 'all', description: 'Essential oil omega complex for cardiovascular and brain health.' },
  { id: 'pb-restore', name: 'PB Restore', timeOfDay: 'morning', phase: 'renew', description: 'Pre and probiotic blend for gut restoration.' },
  { id: 'revitazen', name: 'RevitaZen', timeOfDay: 'evening', phase: 'all', description: 'Calming blend to support restful sleep and relaxation.' },
  { id: 'terrazyme', name: 'TerraZyme', timeOfDay: 'midday', phase: 'all', description: 'Digestive enzyme complex for optimal nutrient absorption.' },
  { id: 'gx-assist', name: 'GX Assist', timeOfDay: 'morning', phase: 'cleanse', description: 'GI cleansing formula to support a healthy digestive environment.' },
  { id: 'ddr-prime', name: 'DDR Prime', timeOfDay: 'morning', phase: 'all', description: 'Cellular complex to support healthy cell function.' },
  { id: 'lemon-oil', name: 'Lemon Essential Oil', timeOfDay: 'morning', phase: 'all', description: 'Add 1-2 drops to water for gentle daily detox support.' },
  { id: 'castor-oil', name: 'Castor Oil (topical)', timeOfDay: 'evening', phase: 'all', description: 'Apply topically over abdomen to support lymphatic drainage.' },
];

/** Phase definitions with descriptions */
export const PHASES: PhaseInfo[] = [
  {
    phase: 'activate',
    name: 'Activate',
    dayRange: 'Days 1–10',
    startDay: 1,
    endDay: 10,
    description: 'Prepare your digestive system and prime your body for the detox process. This gentle activation phase focuses on supporting liver function, boosting enzyme activity, and establishing daily wellness habits.',
    focus: 'Liver support, enzyme activation, and building your daily routine.',
    products: ALL_PRODUCTS.filter(p => p.phase === 'all' || p.phase === 'activate'),
  },
  {
    phase: 'cleanse',
    name: 'Reset & Cleanse',
    dayRange: 'Days 11–20',
    startDay: 11,
    endDay: 20,
    description: 'The core detox stage focusing on deep cellular cleansing and metabolic reset. GX Assist joins your routine to support a healthy GI environment while your body releases stored toxins and resets its natural balance.',
    focus: 'Deep cleansing, gut environment reset, and gentle weight balance.',
    products: ALL_PRODUCTS.filter(p => p.phase === 'all' || p.phase === 'cleanse'),
  },
  {
    phase: 'renew',
    name: 'Renew',
    dayRange: 'Days 21–30',
    startDay: 21,
    endDay: 30,
    description: 'Restore and rebuild with nourishing, restorative support. PB Restore helps replenish beneficial bacteria while your body transitions into its renewed baseline of energy, clarity, and vitality.',
    focus: 'Gut restoration, energy renewal, and establishing your new normal.',
    products: ALL_PRODUCTS.filter(p => p.phase === 'all' || p.phase === 'renew'),
  },
];

/** Get the current phase based on the day number (1-30) */
export function getPhaseForDay(day: number): PhaseInfo {
  if (day <= 10) return PHASES[0];
  if (day <= 20) return PHASES[1];
  return PHASES[2];
}

/** Get all products for a specific day */
export function getProductsForDay(day: number, selectedProducts: string[]): DetoxProduct[] {
  const phase = getPhaseForDay(day);
  return phase.products.filter(p => selectedProducts.includes(p.id));
}

/** Calculate the current day number from start date */
export function getDayNumber(startDate: string): number {
  const start = new Date(startDate);
  const today = new Date();
  start.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  const diffTime = today.getTime() - start.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, Math.min(30, diffDays));
}

/** FAQ content */
export const FAQ_ITEMS = [
  {
    question: 'Is this cleanse safe for me?',
    answer: 'The doTERRA Cleanse & Restore protocol is designed to be gentle and adaptive. It focuses on cellular health and nutritional support rather than extreme restriction. That said, if you have specific health conditions, are pregnant, or nursing, please consult with your healthcare provider before starting any new wellness protocol.'
  },
  {
    question: 'How gentle is this? Will it disrupt my daily life?',
    answer: 'This is considered a "gentle" reset. You\'ll continue eating your regular diet while adding supportive supplements. Most women report feeling more energized by the end of the first week. Some may experience mild adjustment symptoms in the first few days as your body begins its natural cleansing process — this is normal and typically brief.'
  },
  {
    question: 'What products do I need?',
    answer: 'The full doTERRA Cleanse & Restore Kit includes: VMG+, EO Mega+, PB Restore, RevitaZen, TerraZyme, GX Assist, DDR Prime, Lemon essential oil, and Castor oil. You can customize which products to track based on what you have available. The app provides a protocol that can be followed with a partial or complete kit.'
  },
  {
    question: 'How often should I do this cleanse?',
    answer: 'Most wellness practitioners recommend doing the Cleanse & Restore protocol quarterly — once every 3 months. This aligns with your body\'s natural seasonal rhythms and helps maintain optimal cellular health throughout the year. The app supports setting up recurring quarterly reminders.'
  },
  {
    question: 'Can I start the cleanse at any time?',
    answer: 'Yes! While many people prefer to start at the beginning of a month or a new season, you can begin your 30-day journey whenever feels right for you. The app will create a personalized schedule based on your chosen start date. We recommend picking a period when you can maintain a fairly consistent routine.'
  },
  {
    question: 'Do I need to buy specific products?',
    answer: 'The app provides a protocol that can be followed with the doTERRA Cleanse & Restore kit. If you don\'t have all the products, you can select only the ones you have during onboarding. The app will customize your daily schedule accordingly. Products are available through any doTERRA wellness advocate.'
  },
  {
    question: 'How intense is the Phase 2 cleanse?',
    answer: 'Phase 2 is a "gentle" reset. While you will adjust your diet, there is no extreme protocol. We focus on nourishing, gentle foods that support your body\'s natural detox pathways. GX Assist is added during this phase to support a healthy digestive environment.'
  }
];
