import React, { useMemo } from 'react';
import { HistoryStats } from '../types';
import { Calendar, CheckCircle2, TrendingUp, BarChart3, Clock } from 'lucide-react';
import { getHistoryStats } from '../services/historyService';

interface HistoryViewProps {
  onBack: () => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ onBack }) => {
  const stats: HistoryStats = useMemo(() => getHistoryStats(), []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00'); // Fix for timezone parsing offset
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' });
  };

  const getPercentage = (completed: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((completed / total) * 100);
  };

  const last7Days = useMemo(() => {
    // Fill in last 7 days even if empty
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0]; // Simple ISO for matching
        const historyItem = stats.history.find(h => h.date === dateStr);
        days.push({
            date: dateStr,
            displayDate: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
            completed: historyItem ? historyItem.completionCount : 0,
            total: historyItem ? historyItem.totalSteps : 10, // Default approximate max
            actualTotal: historyItem ? historyItem.totalSteps : 0
        });
    }
    return days;
  }, [stats]);

  return (
    <div className="max-w-2xl mx-auto pb-24 animate-in slide-in-from-right duration-300">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button 
          onClick={onBack}
          className="text-slate-500 hover:text-slate-800 font-medium text-sm bg-white border border-slate-200 px-3 py-1.5 rounded-lg transition-colors"
        >
          ← Back
        </button>
        <h2 className="text-2xl font-bold text-slate-800">Your Progress</h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 text-indigo-600 mb-2">
            <TrendingUp size={20} />
            <span className="font-semibold text-sm">Streak</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">{stats.streak} <span className="text-base font-medium text-slate-400">days</span></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-600 mb-2">
            <CheckCircle2 size={20} />
            <span className="font-semibold text-sm">Completed</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">{stats.totalCompletedSteps} <span className="text-base font-medium text-slate-400">steps</span></div>
        </div>
      </div>

      {/* Weekly Visual */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-8">
        <div className="flex items-center gap-2 mb-6">
            <BarChart3 size={20} className="text-slate-400" />
            <h3 className="font-bold text-slate-800">Last 7 Days</h3>
        </div>
        <div className="flex items-end justify-between h-32 px-2">
            {last7Days.map((day, idx) => {
                const percent = day.actualTotal > 0 ? (day.completed / day.actualTotal) * 100 : 0;
                // Min height to show something if 0 but date exists? No, flat is fine.
                // Scale height based on 100%
                return (
                    <div key={idx} className="flex flex-col items-center gap-2 w-full">
                         <div className="relative w-2/3 h-full bg-slate-50 rounded-t-lg overflow-hidden flex items-end">
                            <div 
                                className={`w-full rounded-t-lg transition-all duration-700 ${
                                    percent === 100 ? 'bg-emerald-400' :
                                    percent > 50 ? 'bg-indigo-400' : 
                                    percent > 0 ? 'bg-indigo-300' : 'bg-transparent'
                                }`}
                                style={{ height: `${percent}%` }}
                            />
                         </div>
                         <span className="text-xs font-medium text-slate-400 uppercase">{day.displayDate}</span>
                    </div>
                );
            })}
        </div>
      </div>

      {/* Detailed Log */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <Calendar size={20} className="text-slate-400" />
            History Log
        </h3>
        
        {stats.history.length === 0 ? (
            <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-dashed border-slate-200">
                No routines logged yet. Start today!
            </div>
        ) : (
            stats.history.map((day) => (
                <div key={day.date} className="bg-white p-5 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                        <div>
                            <h4 className="font-bold text-slate-800">{formatDate(day.date)}</h4>
                            <p className="text-xs text-indigo-500 font-medium uppercase tracking-wider">{day.dayOfWeek}</p>
                        </div>
                        <div className="text-right">
                             <span className={`text-lg font-bold ${
                                 day.completionCount === day.totalSteps ? 'text-emerald-500' : 'text-slate-700'
                             }`}>
                                {Math.round((day.completionCount / day.totalSteps) * 100)}%
                             </span>
                             <p className="text-xs text-slate-400">{day.completionCount}/{day.totalSteps} steps</p>
                        </div>
                    </div>
                    
                    {/* Visual Progress Line */}
                    <div className="w-full bg-slate-100 rounded-full h-1.5 mb-4">
                        <div 
                            className="bg-indigo-500 h-1.5 rounded-full" 
                            style={{ width: `${(day.completionCount / day.totalSteps) * 100}%` }}
                        />
                    </div>

                    {/* Detailed Steps Condensed */}
                    <div className="space-y-1">
                        {Object.entries(day.completedItems).map(([stepId, timestamp]) => {
                             // This is a quick lookup to find step name from generic storage id is tricky 
                             // without the full routine object for that specific day. 
                             // For now, we will just show "Completed at X" or try to find it in current constants if possible.
                             // Given the complexity of mapping historical dynamic IDs, we'll list times.
                             // A better way is storing the step Name in history, but we only stored ID.
                             // We'll just show the count summary above to keep it clean, 
                             // and maybe list times as "Activity detected".
                             // Actually, let's skip individual step listing in history summary to avoid ID lookup complexity
                             // unless we want to map IDs back to names (which are in constants).
                             // Let's just show the timestamp of the last activity.
                             return null; 
                        })}
                        <div className="flex items-center gap-1.5 text-xs text-slate-400">
                             <Clock size={12} />
                             Last activity: {new Date(Math.max(...Object.values(day.completedItems))).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                    </div>
                </div>
            ))
        )}
      </div>

    </div>
  );
};

export default HistoryView;