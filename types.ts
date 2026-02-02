
export enum ActivityLevel {
  SEDENTARY = 'sedentary',
  LIGHT = 'light',
  MODERATE = 'moderate',
  ACTIVE = 'active',
  VERY_ACTIVE = 'very_active'
}

export enum Goal {
  LOSE = 'lose',
  MAINTAIN = 'maintain',
  GAIN = 'gain'
}

export interface UserProfile {
  weight: number;
  height: number;
  age: number;
  gender: 'male' | 'female';
  activityLevel: ActivityLevel;
  targetWeight: number;
  targetWeeks: number;
  goal: Goal;
  dailyBudget: number;
}

export interface MealEntry {
  id: string;
  timestamp: number;
  name: string;
  calories: number;
  imageUrl?: string;
  description?: string;
}

export interface DailyState {
  date: string;
  meals: MealEntry[];
}

export interface AppState {
  profile: UserProfile | null;
  history: Record<string, number>; // Date string -> Total Calories
}
