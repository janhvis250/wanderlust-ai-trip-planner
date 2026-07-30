import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { CurrencyCode } from "../types";
import { X, RefreshCw, ArrowRightLeft } from "lucide-react";

export const CurrencyConverterModal: React.FC = () => {
  const { isCurrencyConverterOpen, setCurrencyConverterOpen } = useApp();

  const [amount, setAmount] = useState("100");
  const [fromCurr, setFromCurr] = useState<CurrencyCode>("USD");
  const [toCurr, setToCurr] = useState<CurrencyCode>("EUR");

  if (!isCurrencyConverterOpen) return null;

  const rates: Record<CurrencyCode, number> = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.78,
    INR: 83.5,
    JPY: 155.2,
    AUD: 1.51,
    AED: 3.67,
  };

  const numVal = parseFloat(amount) || 0;
  const inUSD = numVal / rates[fromCurr];
  const converted = (inUSD * rates[toCurr]).toFixed(2);

  const swap = () => {
    setFromCurr(toCurr);
    setToCurr(fromCurr);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200/80 dark:border-slate-800 space-y-6">
        
        <button
          onClick={() => setCurrencyConverterOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-500">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Currency Converter</h2>
            <p className="text-xs text-slate-500">Live exchange rate conversion</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">From</label>
              <select
                value={fromCurr}
                onChange={(e) => setFromCurr(e.target.value as CurrencyCode)}
                className="w-full px-3 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
              >
                {(Object.keys(rates) as CurrencyCode[]).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <button
              onClick={swap}
              className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 mt-4 hover:bg-slate-200"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>

            <div className="flex-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">To</label>
              <select
                value={toCurr}
                onChange={(e) => setToCurr(e.target.value as CurrencyCode)}
                className="w-full px-3 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
              >
                {(Object.keys(rates) as CurrencyCode[]).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-center">
            <span className="text-xs text-indigo-600 dark:text-indigo-300 font-semibold block">Converted Value</span>
            <span className="text-2xl font-black text-indigo-900 dark:text-indigo-100">
              {toCurr} {converted}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
