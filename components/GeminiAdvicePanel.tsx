
import React from 'react';
import { GeminiTip } from '../types';

interface Props {
  tips: GeminiTip[];
  isLoading: boolean;
}

const GeminiAdvicePanel: React.FC<Props> = ({ tips, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-2xl border border-black dark:border-slate-800 mb-6 flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <i className="fas fa-circle-notch fa-spin text-indigo-500 dark:text-indigo-400 text-2xl"></i>
          <p className="text-indigo-600 dark:text-indigo-400 text-sm font-medium">Asisten Gemini sedang menyiapkan tips...</p>
        </div>
      </div>
    );
  }

  if (!tips.length) return null;

  return (
    <div className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-slate-900 dark:to-indigo-950/40 p-6 rounded-2xl border border-black dark:border-slate-800 mb-8 transition-colors">
      <div className="flex items-center gap-2 mb-4">
        <i className="fas fa-magic text-indigo-600 dark:text-indigo-400"></i>
        <h3 className="font-bold text-indigo-900 dark:text-indigo-100">Tips Persiapan Besok</h3>
      </div>
      <div className="space-y-4">
        {tips.map((tip, idx) => (
          <div key={idx} className="bg-white/60 dark:bg-slate-900/60 p-4 rounded-xl shadow-sm border border-black dark:border-slate-800 transition-colors">
            <h4 className="font-bold text-indigo-700 dark:text-indigo-400 text-sm mb-1">{tip.subject}</h4>
            <p className="text-gray-700 dark:text-slate-300 text-sm mb-2 italic">"{tip.tip}"</p>
            <div className="flex items-start gap-2 bg-indigo-500/10 dark:bg-indigo-400/10 p-2 rounded-lg border border-black/5 dark:border-white/5">
              <i className="fas fa-clipboard-check text-indigo-500 dark:text-indigo-400 mt-0.5 text-xs"></i>
              <p className="text-xs font-medium text-indigo-800 dark:text-indigo-300">
                <span className="font-bold">Persiapan:</span> {tip.preparation}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GeminiAdvicePanel;
