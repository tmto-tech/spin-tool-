
import React, { useState } from 'react';
import { FormulaSlot, DEFAULT_FORMULAS, Consequence, DEFAULT_REWARDS, DEFAULT_PUNISHMENTS } from './types';
import SpinWheel from './components/SpinWheel';
import FormulaEditor from './components/FormulaEditor';

const App: React.FC = () => {
  const [formulas, setFormulas] = useState<FormulaSlot[]>(DEFAULT_FORMULAS);
  const [rewards, setRewards] = useState<Consequence[]>(DEFAULT_REWARDS);
  const [punishments, setPunishments] = useState<Consequence[]>(DEFAULT_PUNISHMENTS);
  
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<FormulaSlot | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [consequence, setConsequence] = useState<{ type: 'reward' | 'punishment', text: string } | null>(null);

  const handleFormulaChange = (id: number, newName: string) => {
    setFormulas(prev => prev.map(f => f.id === id ? { ...f, name: newName } : f));
  };

  const handleRewardChange = (id: number, newText: string) => {
    setRewards(prev => prev.map(r => r.id === id ? { ...r, text: newText } : r));
  };

  const handlePunishmentChange = (id: number, newText: string) => {
    setPunishments(prev => prev.map(p => p.id === id ? { ...p, text: newText } : p));
  };

  const spin = () => {
    if (isSpinning) return;
    setResult(null);
    setShowResult(false);
    setConsequence(null);
    setIsSpinning(true);

    const extraDegrees = Math.floor(Math.random() * 360);
    const spins = 5 + Math.floor(Math.random() * 5);
    const totalRotation = rotation + (spins * 360) + extraDegrees;
    setRotation(totalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const normalizedRotation = totalRotation % 360;
      const segmentSize = 360 / formulas.length;
      
      // Since arrow is at the right (90 degrees), we find which segment is at 90 degrees.
      // Math: (PointerAngle - Rotation) normalized to [0, 360)
      let landingIndex = Math.floor(((90 - normalizedRotation + 360) % 360) / segmentSize) % formulas.length;
      
      setResult(formulas[landingIndex]);
      setShowResult(true);
    }, 4000);
  };

  const handleCorrect = () => {
    const randomIdx = Math.floor(Math.random() * rewards.length);
    setConsequence({ type: 'reward', text: rewards[randomIdx].text });
  };

  const handleIncorrect = () => {
    const randomIdx = Math.floor(Math.random() * punishments.length);
    setConsequence({ type: 'punishment', text: punishments[randomIdx].text });
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4 sm:px-6 bg-slate-50">
      <header className="text-center mb-8">
        <div className="inline-block bg-indigo-100 px-6 py-2 rounded-full mb-4 shadow-sm">
          <span className="text-indigo-800 font-bold tracking-widest text-sm">PLAY TIME</span>
        </div>
        <h1 className="text-5xl sm:text-7xl font-fredoka font-black text-indigo-900 mb-2 drop-shadow-md">
          Tomorrow Toppers
        </h1>
        <p className="text-2xl font-fredoka font-medium text-indigo-600">
          Physics Formula Game • Class 12
        </p>
      </header>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Editor Panel */}
        <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col gap-6">
          <FormulaEditor 
            formulas={formulas} 
            rewards={rewards}
            punishments={punishments}
            onUpdateFormula={handleFormulaChange} 
            onUpdateReward={handleRewardChange}
            onUpdatePunishment={handlePunishmentChange}
            disabled={isSpinning}
          />
        </div>

        {/* Right: Wheel Display */}
        <div className="lg:col-span-8 flex flex-col items-center order-1 lg:order-2">
          <div className="relative mb-8">
            <SpinWheel 
              formulas={formulas} 
              rotation={rotation} 
              isSpinning={isSpinning} 
            />
            {/* Arrow on the Right Side */}
            <div className="absolute top-1/2 -right-6 sm:-right-8 -translate-y-1/2 z-20">
              <div className="w-14 h-10 bg-white rounded-l-full shadow-2xl flex items-center justify-center border-y-4 border-l-4 border-indigo-600">
                <i className="fas fa-caret-left text-4xl text-indigo-600 animate-pulse"></i>
              </div>
            </div>
          </div>

          <button
            onClick={spin}
            disabled={isSpinning}
            className={`
              px-16 py-5 rounded-full text-3xl font-fredoka font-bold tracking-wider shadow-2xl transition-all active:scale-95
              ${isSpinning 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200 hover:-translate-y-1'
              }
            `}
          >
            {isSpinning ? 'SPINNING...' : 'SPIN THE WHEEL'}
          </button>

          {/* Result Highlight */}
          <div className={`mt-10 w-full transition-all duration-500 ${showResult ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10 pointer-events-none'}`}>
            {result && !consequence && (
              <div className="bg-white rounded-3xl p-8 shadow-2xl border-4 border-indigo-200 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-400 via-amber-400 to-violet-400"></div>
                <h2 className="text-indigo-500 font-bold uppercase tracking-widest text-sm mb-2">Selected Formula</h2>
                <div className="text-4xl sm:text-6xl font-fredoka font-extrabold text-indigo-900 mb-8 px-4">
                  {result.name}
                </div>
                
                <div className="flex flex-wrap justify-center gap-6">
                  <button 
                    onClick={handleCorrect}
                    className="flex items-center gap-3 px-10 py-4 bg-emerald-500 text-white rounded-2xl font-bold text-xl hover:bg-emerald-600 shadow-lg hover:shadow-emerald-200 transition-all active:scale-95"
                  >
                    <i className="fas fa-check-circle"></i> Correct!
                  </button>
                  <button 
                    onClick={handleIncorrect}
                    className="flex items-center gap-3 px-10 py-4 bg-rose-500 text-white rounded-2xl font-bold text-xl hover:bg-rose-600 shadow-lg hover:shadow-rose-200 transition-all active:scale-95"
                  >
                    <i className="fas fa-times-circle"></i> Incorrect!
                  </button>
                </div>
              </div>
            )}

            {/* Final Consequence Display */}
            {consequence && (
              <div className={`
                bg-white rounded-3xl p-8 shadow-2xl border-4 text-center relative overflow-hidden animate-bounce-short
                ${consequence.type === 'reward' ? 'border-emerald-200' : 'border-rose-200'}
              `}>
                <div className={`absolute top-0 left-0 w-full h-2 ${consequence.type === 'reward' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                <div className="mb-4">
                   <i className={`text-7xl ${consequence.type === 'reward' ? 'fas fa-gift text-emerald-500' : 'fas fa-skull-crossbones text-rose-500'}`}></i>
                </div>
                <h2 className={`font-bold uppercase tracking-widest text-sm mb-2 ${consequence.type === 'reward' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {consequence.type === 'reward' ? 'Random Gift Unlocked!' : 'Random Punishment!'}
                </h2>
                <div className={`text-5xl font-fredoka font-extrabold mb-10 ${consequence.type === 'reward' ? 'text-emerald-900' : 'text-rose-900'}`}>
                  {consequence.text}
                </div>
                <button 
                  onClick={() => setShowResult(false)}
                  className="px-10 py-3 bg-gray-100 text-gray-700 rounded-full font-bold hover:bg-gray-200 transition-colors"
                >
                  Next Round
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-short {
          animation: bounce-short 0.5s ease-in-out;
        }
      `}</style>

      <footer className="mt-auto pt-16 pb-8 text-center">
        <p className="text-indigo-400 font-medium flex items-center justify-center gap-2">
          Made in love with <i className="fas fa-heart text-rose-500"></i> St. Sai Nath School
        </p>
      </footer>
    </div>
  );
};

export default App;
