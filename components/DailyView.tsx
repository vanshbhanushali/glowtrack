import React from 'react';
import { DailyRoutine, ProductStep, CompletionState } from '../types';
import { CheckCircle2, Circle, Sun, Moon, Info, Clock } from 'lucide-react';

interface DailyViewProps {
  routine: DailyRoutine;
  completedItems: CompletionState;
  onToggle: (id: string) => void;
  onExplain: () => void;
  isExplainLoading: boolean;
}

const StepItem: React.FC<{ 
  step: ProductStep; 
  completedAt?: number; 
  onToggle: () => void 
}> = ({ step, completedAt, onToggle }) => {
  
  const getBadgeColor = (cat: string) => {
    switch(cat) {
      case 'active': return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'protect': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'recover': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const isCompleted = !!completedAt;

  return (
    <div 
      onClick={onToggle}
      className={`group flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md ${
        isCompleted 
          ? 'bg-emerald-50/50 border-emerald-100' 
          : 'bg-white border-slate-100 hover:border-slate-300'
      }`}
    >
      <div className={`mt-1 transition-colors duration-300 ${isCompleted ? 'text-emerald-500' : 'text-slate-300 group-hover:text-slate-400'}`}>
        {isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} />}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h4 className={`font-semibold transition-colors ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
            {step.name}
          </h4>
          <span className={`text-[10px] px-2 py-0.5 rounded-full border uppercase tracking-wider font-medium ${getBadgeColor(step.category)}`}>
            {step.type}
          </span>
        </div>
        
        {step.instructions && (
          <p className={`text-sm mt-1 transition-colors ${isCompleted ? 'text-slate-400' : 'text-slate-600'}`}>
            {step.instructions}
          </p>
        )}

        {isCompleted && (
          <div className="flex items-center gap-1 mt-2 text-xs text-emerald-600 font-medium animate-in fade-in duration-300">
            <Clock size={12} />
            <span>Done at {formatTime(completedAt)}</span>
          </div>
        )}
      </div>
    </div>
  );
};

const RoutineSection: React.FC<{
  title: string;
  icon: React.ReactNode;
  steps: ProductStep[];
  completedItems: CompletionState;
  onToggle: (id: string) => void;
  colorClass: string;
}> = ({ title, icon, steps, completedItems, onToggle, colorClass }) => {
  const completedCount = steps.filter(s => !!completedItems[s.id]).length;
  const progress = Math.round((completedCount / steps.length) * 100);

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${colorClass} text-white`}>
            {icon}
          </div>
          <h3 className="text-xl font-bold text-slate-800">{title}</h3>
        </div>
        <div className="text-sm font-medium text-slate-500">
          {progress}% Done
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-slate-100 rounded-full mb-6 overflow-hidden">
        <div 
          className={`h-full transition-all duration-500 ease-out ${colorClass}`} 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="space-y-3">
        {steps.map((step) => (
          <StepItem 
            key={step.id} 
            step={step} 
            completedAt={completedItems[step.id]} 
            onToggle={() => onToggle(step.id)}
          />
        ))}
      </div>
    </div>
  );
};

const DailyView: React.FC<DailyViewProps> = ({ 
  routine, 
  completedItems, 
  onToggle, 
  onExplain, 
  isExplainLoading 
}) => {
  return (
    <div className="max-w-2xl mx-auto pb-24 animate-in fade-in duration-500">
      {/* Header Card */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-8 -mt-8 blur-2xl"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-indigo-100 font-medium mb-1">Today's Focus</p>
              <h2 className="text-3xl font-bold tracking-tight">{routine.focus}</h2>
            </div>
            <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 text-sm font-semibold">
              {routine.dayOfWeek}
            </div>
          </div>
          
          <button 
            onClick={onExplain}
            disabled={isExplainLoading}
            className="flex items-center gap-2 bg-white text-indigo-600 px-4 py-2 rounded-full text-sm font-bold hover:bg-indigo-50 transition-colors disabled:opacity-70"
          >
            {isExplainLoading ? (
               <span className="animate-pulse">Analyzing...</span>
            ) : (
              <>
                <Info size={16} />
                Why this routine?
              </>
            )}
          </button>
        </div>
      </div>

      <div className="px-2">
        <RoutineSection 
          title="Morning Routine" 
          icon={<Sun size={20} />} 
          steps={routine.am} 
          completedItems={completedItems} 
          onToggle={onToggle}
          colorClass="bg-orange-400"
        />

        <div className="h-px bg-slate-200 my-8"></div>

        <RoutineSection 
          title="Evening Routine" 
          icon={<Moon size={20} />} 
          steps={routine.pm} 
          completedItems={completedItems} 
          onToggle={onToggle}
          colorClass="bg-indigo-500"
        />
      </div>
    </div>
  );
};

export default DailyView;