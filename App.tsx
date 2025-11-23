import React, { useState, useEffect, useCallback } from 'react';
import { SKINCARE_SCHEDULE } from './constants';
import DailyView from './components/DailyView';
import WeeklyCalendar from './components/WeeklyCalendar';
import ChatModal from './components/ChatModal';
import HistoryView from './components/HistoryView';
import { explainRoutine } from './services/geminiService';
import { getLocalDateString } from './services/historyService';
import { MessageCircle, Sparkles, AlertCircle, History } from 'lucide-react';
import { DailyRoutine, CompletionState } from './types';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'history'>('home');
  const [selectedDay, setSelectedDay] = useState<string>('');
  const [routine, setRoutine] = useState<DailyRoutine | null>(null);
  
  // Changed from boolean map to timestamp map
  const [completedItems, setCompletedItems] = useState<CompletionState>({});
  
  const [dateString, setDateString] = useState<string>('');
  
  // AI States
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [isExplainLoading, setIsExplainLoading] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Initialize Date
  useEffect(() => {
    const today = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentDayName = days[today.getDay()];
    
    // Use helper to ensure timezone consistency
    const isoDate = getLocalDateString(today);
    setDateString(isoDate);
    
    // Select today initially
    setSelectedDay(currentDayName);
  }, []);

  // Update routine when day changes
  useEffect(() => {
    if (!selectedDay) return;
    const foundRoutine = SKINCARE_SCHEDULE.find(r => r.dayOfWeek === selectedDay);
    setRoutine(foundRoutine || null);
    setAiExplanation(null); // Reset explanation on day change
  }, [selectedDay]);

  // Load completed items from local storage
  useEffect(() => {
    if (!dateString) return;
    const stored = localStorage.getItem(`glowtrack_${dateString}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Migration logic: if old format (boolean), convert to timestamps (mock time)
        // or just accept it if we want to be safe. 
        // Let's assume strict new format or basic conversion.
        const normalized: CompletionState = {};
        Object.keys(parsed).forEach(key => {
            if (typeof parsed[key] === 'boolean' && parsed[key] === true) {
                normalized[key] = Date.now();
            } else if (typeof parsed[key] === 'number') {
                normalized[key] = parsed[key];
            }
        });
        setCompletedItems(normalized);
      } catch (e) {
        setCompletedItems({});
      }
    } else {
        setCompletedItems({});
    }
  }, [dateString]);

  const handleToggle = useCallback((itemId: string) => {
    if (!dateString) return;
    
    setCompletedItems(prev => {
      const newState = { ...prev };
      if (newState[itemId]) {
        delete newState[itemId]; // Remove if exists (toggle off)
      } else {
        newState[itemId] = Date.now(); // Add timestamp (toggle on)
      }
      localStorage.setItem(`glowtrack_${dateString}`, JSON.stringify(newState));
      return newState;
    });
  }, [dateString]);

  const handleExplain = async () => {
    if (!routine) return;
    setIsExplainLoading(true);
    const text = await explainRoutine(routine);
    setAiExplanation(text);
    setIsExplainLoading(false);
  };

  const getDayGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) return "Good morning";
      if (hour < 18) return "Good afternoon";
      return "Good evening";
  };

  if (!routine) return <div className="min-h-screen flex items-center justify-center bg-slate-50"><span className="loader">Loading GlowTrack...</span></div>;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100">
      
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setCurrentView('home')}
          >
            <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Sparkles className="text-white w-4 h-4" />
            </div>
            <h1 className="font-bold text-lg tracking-tight text-slate-900">GlowTrack</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <button
                onClick={() => setCurrentView(currentView === 'home' ? 'history' : 'home')}
                className={`p-2 rounded-full transition-colors ${currentView === 'history' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-500 hover:bg-slate-100'}`}
                title="History & Progress"
            >
                <History size={22} />
            </button>
            <button 
                onClick={() => setIsChatOpen(true)}
                className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors relative"
            >
                <MessageCircle size={24} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        
        {currentView === 'history' ? (
          <HistoryView onBack={() => setCurrentView('home')} />
        ) : (
          <>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-1">{getDayGreeting()}, Beautiful.</h2>
                <p className="text-slate-500 text-sm">Let's keep that barrier healthy.</p>
            </div>

            {/* Weekly Nav */}
            <div className="mb-8">
                <WeeklyCalendar currentDay={selectedDay} onDaySelect={setSelectedDay} />
            </div>

            {/* AI Explanation Result Box */}
            {aiExplanation && (
                <div className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-xl border border-indigo-100 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
                    <Sparkles className="text-indigo-500 mt-1 flex-shrink-0" size={18} />
                    <div className="text-sm text-indigo-900 leading-relaxed">
                        {aiExplanation}
                    </div>
                    <button onClick={() => setAiExplanation(null)} className="text-indigo-300 hover:text-indigo-500">
                        <AlertCircle size={16} />
                    </button>
                </div>
            )}

            {/* Main Routine */}
            <DailyView 
                routine={routine} 
                completedItems={completedItems} 
                onToggle={handleToggle} 
                onExplain={handleExplain}
                isExplainLoading={isExplainLoading}
            />
            
            <div className="text-center text-xs text-slate-400 pb-8">
                Routine based on Skin Cycling principles. <br/>
                Always patch test new products.
            </div>
          </>
        )}
      </main>

      <ChatModal 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        currentRoutine={routine}
      />
    </div>
  );
}

export default App;