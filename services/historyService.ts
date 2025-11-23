import { CompletionState, DayHistory, HistoryStats } from '../types';
import { SKINCARE_SCHEDULE } from '../constants';

const STORAGE_PREFIX = 'glowtrack_';

// Helper to get total steps for a specific day of the week
const getTotalStepsForDay = (dayName: string): number => {
  const routine = SKINCARE_SCHEDULE.find(r => r.dayOfWeek === dayName);
  if (!routine) return 0;
  return routine.am.length + routine.pm.length;
};

// Get formatted date string YYYY-MM-DD
export const getLocalDateString = (date: Date = new Date()): string => {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().split('T')[0];
};

export const getHistoryStats = (): HistoryStats => {
  const history: DayHistory[] = [];
  const today = new Date();
  let streak = 0;
  let totalCompletedSteps = 0;
  let totalPossibleSteps = 0; // For adherence calculation based on logged days

  // Analyze last 30 days
  for (let i = 0; i < 30; i++) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    const dateKey = getLocalDateString(d);
    const dayName = d.toLocaleDateString('en-US', { weekday: 'long' });
    
    const stored = localStorage.getItem(`${STORAGE_PREFIX}${dateKey}`);
    
    if (stored) {
      const completedItems: CompletionState = JSON.parse(stored);
      const completionCount = Object.keys(completedItems).length;
      const dayTotal = getTotalStepsForDay(dayName);
      
      if (completionCount > 0) {
        history.push({
          date: dateKey,
          completionCount,
          totalSteps: dayTotal,
          completedItems,
          dayOfWeek: dayName
        });

        totalCompletedSteps += completionCount;
        totalPossibleSteps += dayTotal;

        // Streak calculation (consecutive days with at least 1 action, starting from today/yesterday)
        // Simple logic: if i is increasing and we have data, streak++. 
        // If we hit a day with no data (and it's not today, assuming today might not be started), break.
        // But for "Current Streak", we look backwards from today.
      }
    }
  }

  // Calculate streak separately to be accurate
  let currentStreak = 0;
  for (let i = 0; i < 365; i++) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    const dateKey = getLocalDateString(d);
    const stored = localStorage.getItem(`${STORAGE_PREFIX}${dateKey}`);
    if (stored) {
       const data = JSON.parse(stored);
       if (Object.keys(data).length > 0) {
         currentStreak++;
       } else {
         if (i === 0) continue; // If today is empty, don't break streak yet (unless yesterday was also empty)
         break;
       }
    } else {
       if (i === 0) continue;
       break;
    }
  }

  // Calculate Average Adherence
  const averageAdherence = totalPossibleSteps > 0 
    ? Math.round((totalCompletedSteps / totalPossibleSteps) * 100) 
    : 0;

  return {
    streak: currentStreak,
    totalCompletedSteps,
    averageAdherence,
    history: history.sort((a, b) => b.date.localeCompare(a.date)) // Sort descending (newest first)
  };
};