
import React, { useState, useEffect } from 'react';
import { MODULES } from './constants';
import { ModuleId, ModuleContent } from './types';
import MentorChat from './components/MentorChat';
import RiskCalculator from './components/RiskCalculator';
import AnimatedIllustration from './components/AnimatedIllustration';
import KnowledgeCheck from './components/KnowledgeCheck';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleContent>(MODULES[0]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [completedModules, setCompletedModules] = useState<Set<ModuleId>>(new Set());

  const handleModuleComplete = () => {
    setCompletedModules(prev => {
      const next = new Set(prev);
      next.add(activeModule.id);
      return next;
    });
  };

  const progress = (completedModules.size / MODULES.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar for navigation */}
      <aside className={`fixed md:relative z-20 w-64 h-screen md:h-auto bg-slate-900 text-white transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10 group cursor-pointer">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/50 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-chart-line text-white text-xl"></i>
            </div>
            <h1 className="text-xl font-bold tracking-tight">ForexMentor</h1>
          </div>
          
          <nav className="space-y-2 flex-1 overflow-y-auto">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Curriculum</p>
            {MODULES.map((mod) => (
              <button
                key={mod.id}
                onClick={() => {
                  setActiveModule(mod);
                  setIsSidebarOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                  activeModule.id === mod.id 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <i className={`fa-solid ${mod.icon} w-5`}></i>
                  <span className="text-sm font-medium">{mod.title}</span>
                </div>
                {completedModules.has(mod.id) && (
                  <i className="fa-solid fa-circle-check text-green-400 text-xs"></i>
                )}
              </button>
            ))}
          </nav>

          <div className="mt-auto p-5 bg-slate-800 rounded-2xl border border-slate-700">
            <div className="flex justify-between items-center mb-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Your Progress</p>
              <span className="text-xs font-bold text-blue-400">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2 mb-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-1000" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-slate-500">{completedModules.size} of {MODULES.length} modules mastered</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <i className="fa-solid fa-chart-line text-white text-sm"></i>
            </div>
            <span className="font-bold text-slate-900">ForexMentor</span>
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600">
            <i className={`fa-solid ${isSidebarOpen ? 'fa-xmark' : 'fa-bars-staggered'} text-xl`}></i>
          </button>
        </header>

        <div className="p-4 md:p-8 lg:p-12 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Active Module Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <AnimatedIllustration type={activeModule.id} />
                
                <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-3xl shadow-inner">
                      <i className={`fa-solid ${activeModule.icon}`}></i>
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 tracking-tight">{activeModule.title}</h2>
                      <p className="text-slate-500 font-medium">{activeModule.description}</p>
                    </div>
                  </div>

                  <div className="prose prose-slate max-w-none mb-12 text-slate-700 leading-relaxed text-lg">
                    {activeModule.content.split('\n').map((line, i) => (
                      <p key={i} className="mb-4 last:mb-0">
                        {line.startsWith('•') ? (
                          <span className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1.5">•</span>
                            <span>{line.substring(1)}</span>
                          </span>
                        ) : line}
                      </p>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                    {activeModule.keyTakeaways.map((takeaway, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 transition-colors">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <i className="fa-solid fa-check text-xs"></i>
                        </div>
                        <span className="text-sm font-bold text-slate-700">{takeaway}</span>
                      </div>
                    ))}
                  </div>

                  {activeModule.quiz && (
                    <KnowledgeCheck 
                      questions={activeModule.quiz} 
                      onComplete={handleModuleComplete} 
                      key={activeModule.id} 
                    />
                  )}

                  <div className="mt-12 flex justify-between items-center pt-8 border-t border-slate-100">
                    <button 
                      disabled={activeModule.id === MODULES[0].id}
                      onClick={() => {
                        const idx = MODULES.findIndex(m => m.id === activeModule.id);
                        setActiveModule(MODULES[idx - 1]);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-blue-600 disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
                    >
                      <i className="fa-solid fa-arrow-left-long"></i> Back
                    </button>
                    <button 
                      disabled={activeModule.id === MODULES[MODULES.length - 1].id}
                      onClick={() => {
                        const idx = MODULES.findIndex(m => m.id === activeModule.id);
                        setActiveModule(MODULES[idx + 1]);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-blue-600 text-white px-8 py-3 rounded-2xl text-sm font-black hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-200"
                    >
                      Next Step <i className="fa-solid fa-arrow-right-long"></i>
                    </button>
                  </div>
                </section>
              </div>
            </div>

            {/* Sidebar Tools & Chat */}
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
              <RiskCalculator />
              <MentorChat />
              
              <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-slate-200">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <i className="fa-solid fa-quote-right text-6xl"></i>
                </div>
                <h3 className="font-black text-xs uppercase tracking-[0.2em] mb-4 text-blue-400 flex items-center gap-2">
                  <i className="fa-solid fa-bolt"></i>
                  Pro Insight
                </h3>
                <p className="text-lg font-medium leading-relaxed italic text-slate-200">
                  "The goal of a successful trader is to make the best trades. Money is secondary."
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                    <i className="fa-solid fa-user-tie text-slate-400"></i>
                  </div>
                  <span className="text-xs font-bold text-slate-400">— Alexander Elder</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-auto py-10 px-4 border-t border-slate-200 text-center bg-white/50 backdrop-blur">
          <div className="flex justify-center gap-6 mb-4 opacity-50">
            <i className="fa-brands fa-twitter hover:text-blue-400 transition-colors"></i>
            <i className="fa-brands fa-linkedin hover:text-blue-700 transition-colors"></i>
            <i className="fa-brands fa-github hover:text-slate-900 transition-colors"></i>
          </div>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">
            &copy; 2024 ForexMentor Pro &bull; Education for the modern trader
          </p>
        </footer>
      </main>

      {/* Mobile Overlay for Sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-10 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default App;
