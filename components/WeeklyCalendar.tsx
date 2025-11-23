import React from 'react';
import { SKINCARE_SCHEDULE } from '../constants';
import { Check } from 'lucide-react';

interface WeeklyCalendarProps {
  currentDay: string;
  onDaySelect: (day: string) => void;
}

const WeeklyCalendar: React.FC<WeeklyCalendarProps> = ({ currentDay, onDaySelect }) => {
  const shortDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex gap-3 min-w-max">
            {SKINCARE_SCHEDULE.map((day, idx) => {
                const isSelected = day.dayOfWeek === currentDay;
                const isExfoliation = day.focus.includes('Exfoliation');
                const isRetinol = day.focus.includes('Retinoid');
                
                let indicatorColor = 'bg-emerald-400'; // Recovery/Normal
                if (isExfoliation) indicatorColor = 'bg-rose-400';
                if (isRetinol) indicatorColor = 'bg-purple-400';

                return (
                    <div 
                        key={day.dayOfWeek}
                        onClick={() => onDaySelect(day.dayOfWeek)}
                        className={`
                            flex flex-col items-center justify-between
                            w-20 h-24 rounded-2xl p-3 cursor-pointer transition-all border
                            ${isSelected 
                                ? 'bg-slate-800 text-white border-slate-800 shadow-lg scale-105' 
                                : 'bg-white text-slate-500 border-slate-100 hover:border-slate-300'
                            }
                        `}
                    >
                        <span className="text-xs font-bold uppercase tracking-wider">
                            {shortDays[idx]}
                        </span>
                        
                        <div className={`w-2 h-2 rounded-full ${indicatorColor} mb-2`} />

                        <div className="text-[10px] text-center leading-tight opacity-80 line-clamp-2">
                             {day.focus.split(' ')[0]}
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
  );
};

export default WeeklyCalendar;
