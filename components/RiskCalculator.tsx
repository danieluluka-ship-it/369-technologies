
import React, { useState } from 'react';

const RiskCalculator: React.FC = () => {
  const [balance, setBalance] = useState<number>(1000);
  const [riskPercent, setRiskPercent] = useState<number>(1);
  const [stopLossPips, setStopLossPips] = useState<number>(20);

  const riskAmount = (balance * riskPercent) / 100;
  const positionSize = stopLossPips > 0 ? (riskAmount / (stopLossPips * 10)) : 0;

  const getSafetyColor = () => {
    if (riskPercent <= 1) return 'bg-green-500';
    if (riskPercent <= 3) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getSafetyText = () => {
    if (riskPercent <= 1) return 'Professional Level';
    if (riskPercent <= 3) return 'Aggressive';
    return 'Dangerous / Gambling';
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 transition-all hover:shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold flex items-center gap-2 text-slate-900">
          <i className="fa-solid fa-calculator text-blue-600"></i>
          Position Sizer
        </h3>
        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded text-white ${getSafetyColor()}`}>
          {getSafetyText()}
        </span>
      </div>

      <div className="space-y-4">
        <div className="bg-slate-50 p-3 rounded-xl">
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Account Balance</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
            <input 
              type="number" 
              value={balance} 
              onChange={(e) => setBalance(Number(e.target.value))}
              className="w-full pl-8 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-3 rounded-xl">
            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Risk %</label>
            <input 
              type="number" 
              step="0.1"
              value={riskPercent} 
              onChange={(e) => setRiskPercent(Number(e.target.value))}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm font-semibold"
            />
          </div>
          <div className="bg-slate-50 p-3 rounded-xl">
            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">SL (Pips)</label>
            <input 
              type="number" 
              value={stopLossPips} 
              onChange={(e) => setStopLossPips(Number(e.target.value))}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm font-semibold"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-500">Dollar Risk:</span>
            <span className="font-bold text-slate-900">${riskAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between items-center bg-blue-50 p-3 rounded-xl border border-blue-100">
            <span className="text-sm font-semibold text-blue-700">Lot Size:</span>
            <span className="text-xl font-black text-blue-900">{positionSize.toFixed(2)} <span className="text-xs font-normal">Lots</span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskCalculator;
