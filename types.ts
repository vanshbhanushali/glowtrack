export enum RoutineType {
  AM = 'Morning',
  PM = 'Evening'
}

export enum StepType {
  CLEANSER = 'Cleanser',
  TONER = 'Toner',
  SERUM = 'Serum',
  MOISTURIZER = 'Moisturizer',
  SPF = 'SPF',
  TREATMENT = 'Treatment',
  EXFOLIANT = 'Exfoliant',
  MASK = 'Mask',
  EYE_CREAM = 'Eye Cream'
}

export interface ProductStep {
  id: string;
  name: string;
  type: StepType;
  instructions?: string;
  category: 'core' | 'active' | 'protect' | 'recover';
}

export interface DailyRoutine {
  dayOfWeek: string; // "Monday", "Tuesday", etc.
  focus: string; // e.g., "Exfoliation Night", "Hydration"
  am: ProductStep[];
  pm: ProductStep[];
}

export interface CompletionState {
  [stepId: string]: number; // Store timestamp of completion
}

export interface DayHistory {
  date: string; // YYYY-MM-DD
  completionCount: number;
  totalSteps: number;
  completedItems: CompletionState;
  dayOfWeek: string;
}

export interface HistoryStats {
  streak: number;
  totalCompletedSteps: number;
  averageAdherence: number;
  history: DayHistory[];
}