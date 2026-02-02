
import React, { useState, useEffect } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import HistoryView from './components/HistoryView';
import { UserProfile, DailyState } from './types';
import { LayoutDashboard, CalendarDays } from 'lucide-react';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [dailyState, setDailyState] = useState<DailyState>({
    date: new Date().toLocaleDateString('fr-FR'),
    meals: [],
  });
  const [history, setHistory] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'today' | 'history'>('today');

  useEffect(() => {
    const savedProfile = localStorage.getItem('gemini_user_profile');
    const savedDaily = localStorage.getItem('gemini_daily_state');
    const savedHistory = localStorage.getItem('gemini_history');
    
    if (savedProfile) setUserProfile(JSON.parse(savedProfile));
    if (savedHistory) setHistory(JSON.parse(savedHistory));
    
    if (savedDaily) {
      const parsedDaily = JSON.parse(savedDaily);
      if (parsedDaily.date === new Date().toLocaleDateString('fr-FR')) {
        setDailyState(parsedDaily);
      } else {
        setDailyState({ date: new Date().toLocaleDateString('fr-FR'), meals: [] });
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const total = dailyState.meals.reduce((sum, m) => sum + m.calories, 0);
    const newHistory = { ...history, [dailyState.date]: total };
    setHistory(newHistory);
    localStorage.setItem('gemini_history', JSON.stringify(newHistory));
    localStorage.setItem('gemini_daily_state', JSON.stringify(dailyState));
  }, [dailyState]);

  useEffect(() => {
    if (userProfile) {
      localStorage.setItem('gemini_user_profile', JSON.stringify(userProfile));
    }
  }, [userProfile]);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-black text-indigo-600 uppercase tracking-widest">Chargement...</div>;

  const handleReset = () => {
    if (confirm("Voulez-vous vraiment tout réinitialiser ?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen bg-slate-50 shadow-2xl flex flex-col relative overflow-hidden">
      {/* Zone de contenu principale */}
      <main className="flex-1 overflow-y-auto scroll-smooth bg-white">
        {!userProfile ? (
          <Onboarding onComplete={setUserProfile} />
        ) : activeTab === 'today' ? (
          <Dashboard 
            profile={userProfile} 
            dailyState={dailyState} 
            setDailyState={setDailyState}
            onReset={handleReset}
          />
        ) : (
          <HistoryView history={history} budget={userProfile.dailyBudget} />
        )}
      </main>

      {/* Menu de navigation compact en bas */}
      {userProfile && (
        <nav className="shrink-0 bg-white/80 backdrop-blur-2xl border-t border-slate-100 flex justify-around p-3 pb-8 z-50">
          <button 
            onClick={() => setActiveTab('today')}
            className={`flex flex-col items-center gap-1 transition-all duration-300 w-full ${activeTab === 'today' ? 'text-indigo-600' : 'text-slate-300'}`}
          >
            <div className={`p-2 rounded-2xl transition-all ${activeTab === 'today' ? 'bg-indigo-50' : ''}`}>
              <LayoutDashboard size={22} strokeWidth={activeTab === 'today' ? 3 : 2} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">Aujourd'hui</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center gap-1 transition-all duration-300 w-full ${activeTab === 'history' ? 'text-indigo-600' : 'text-slate-300'}`}
          >
            <div className={`p-2 rounded-2xl transition-all ${activeTab === 'history' ? 'bg-indigo-50' : ''}`}>
              <CalendarDays size={22} strokeWidth={activeTab === 'history' ? 3 : 2} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">Mon Mois</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
