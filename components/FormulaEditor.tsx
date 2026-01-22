
import React, { useState } from 'react';
import { FormulaSlot, Consequence } from '../types';

interface FormulaEditorProps {
  formulas: FormulaSlot[];
  rewards: Consequence[];
  punishments: Consequence[];
  onUpdateFormula: (id: number, name: string) => void;
  onUpdateReward: (id: number, text: string) => void;
  onUpdatePunishment: (id: number, text: string) => void;
  disabled: boolean;
}

const FormulaEditor: React.FC<FormulaEditorProps> = ({ 
  formulas, 
  rewards, 
  punishments, 
  onUpdateFormula, 
  onUpdateReward, 
  onUpdatePunishment, 
  disabled 
}) => {
  const [activeTab, setActiveTab] = useState<'formulas' | 'gifts' | 'saja'>('formulas');

  return (
    <div className="bg-white rounded-3xl shadow-xl border-2 border-indigo-100 w-full overflow-hidden flex flex-col max-h-[700px]">
      <div className="flex bg-indigo-50/50 p-1 shrink-0">
        <button 
          onClick={() => setActiveTab('formulas')}
          className={`flex-1 py-3 text-sm font-bold rounded-2xl transition-all ${activeTab === 'formulas' ? 'bg-white text-indigo-600 shadow-sm' : 'text-indigo-400 hover:text-indigo-500'}`}
        >
          Formulas (10)
        </button>
        <button 
          onClick={() => setActiveTab('gifts')}
          className={`flex-1 py-3 text-sm font-bold rounded-2xl transition-all ${activeTab === 'gifts' ? 'bg-white text-emerald-600 shadow-sm' : 'text-emerald-400 hover:text-emerald-500'}`}
        >
          Gifts 🎁
        </button>
        <button 
          onClick={() => setActiveTab('saja')}
          className={`flex-1 py-3 text-sm font-bold rounded-2xl transition-all ${activeTab === 'saja' ? 'bg-white text-rose-600 shadow-sm' : 'text-rose-400 hover:text-rose-500'}`}
        >
          Saja ⚠️
        </button>
      </div>

      <div className="p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-100">
        {activeTab === 'formulas' && (
          <div className="space-y-3">
            <h3 className="font-fredoka font-bold text-indigo-900 mb-2">Edit Wheel Labels</h3>
            {formulas.map((f, i) => (
              <div key={f.id} className="flex items-center gap-2 group">
                <span className="w-5 text-[10px] font-black text-indigo-300 text-right">{i+1}</span>
                <div className="relative flex-1 flex items-center">
                  <div className="absolute left-3 w-4 h-4 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: f.color }}></div>
                  <input
                    type="text"
                    value={f.name}
                    onChange={(e) => onUpdateFormula(f.id, e.target.value)}
                    disabled={disabled}
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border-2 border-transparent rounded-xl text-gray-700 font-bold focus:bg-white focus:border-indigo-400 outline-none text-sm"
                    placeholder={`Formula ${i + 1}`}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'gifts' && (
          <div className="space-y-4">
            <h3 className="font-fredoka font-bold text-emerald-900 mb-2">Edit Random Gifts (4)</h3>
            {rewards.map((r, i) => (
              <div key={r.id} className="relative flex items-center">
                <i className="fas fa-gift absolute left-3 text-emerald-400"></i>
                <input
                  type="text"
                  value={r.text}
                  onChange={(e) => onUpdateReward(r.id, e.target.value)}
                  disabled={disabled}
                  className="w-full pl-10 pr-4 py-3 bg-emerald-50 border-2 border-transparent rounded-xl text-emerald-700 font-bold focus:bg-white focus:border-emerald-400 outline-none"
                  placeholder={`Reward ${i + 1}`}
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'saja' && (
          <div className="space-y-4">
            <h3 className="font-fredoka font-bold text-rose-900 mb-2">Edit Random Punishments (4)</h3>
            {punishments.map((p, i) => (
              <div key={p.id} className="relative flex items-center">
                <i className="fas fa-bolt absolute left-3 text-rose-400"></i>
                <input
                  type="text"
                  value={p.text}
                  onChange={(e) => onUpdatePunishment(p.id, e.target.value)}
                  disabled={disabled}
                  className="w-full pl-10 pr-4 py-3 bg-rose-50 border-2 border-transparent rounded-xl text-rose-700 font-bold focus:bg-white focus:border-rose-400 outline-none"
                  placeholder={`Punishment ${i + 1}`}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-slate-50 p-4 border-t border-gray-100 shrink-0">
        <div className="flex items-center gap-2 text-[10px] text-gray-400 font-medium uppercase tracking-wider">
          <i className="fas fa-info-circle"></i>
          <span>Live updates enabled for Tomorrow Toppers</span>
        </div>
      </div>
    </div>
  );
};

export default FormulaEditor;
