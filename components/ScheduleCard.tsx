
import React from 'react';
import { ScheduleItem } from '../types';

interface Props {
  item: ScheduleItem;
  isActive?: boolean;
  onEdit?: (item: ScheduleItem) => void;
  onDelete?: (id: string) => void;
}

const ScheduleCard: React.FC<Props> = ({ item, isActive, onEdit, onDelete }) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete && confirm(`Hapus mata pelajaran "${item.subject}"?`)) {
      onDelete(item.id);
    }
  };

  return (
    <div className={`group relative overflow-hidden p-5 rounded-2xl transition-all duration-300 border border-black dark:border-slate-800 ${isActive ? 'ring-4 ring-indigo-500 shadow-2xl scale-[1.02] bg-white dark:bg-slate-900' : 'bg-white dark:bg-slate-900 shadow-md hover:shadow-lg'}`}>
      {isActive && (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold rounded-full animate-pulse">
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
          SEDANG BERLANGSUNG
        </div>
      )}
      
      <div className="flex gap-4 items-center">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white shrink-0 ${item.color} border border-black/10 dark:border-white/10 shadow-inner`}>
          <i className="fas fa-book-open text-xl"></i>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-gray-800 dark:text-slate-100 text-lg leading-tight mt-1">{item.subject}</h3>
            <div className="flex flex-col gap-2 shrink-0 ml-2">
              {onEdit && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(item);
                  }}
                  className={`px-3 py-1.5 flex items-center justify-center gap-1.5 rounded-lg border border-black dark:border-slate-700 text-[10px] font-bold uppercase tracking-wider transition-all active:scale-95 w-20 ${isActive ? 'bg-indigo-600 text-white border-transparent shadow-md' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                >
                  <i className="fas fa-pen"></i>
                  Edit
                </button>
              )}
              {onDelete && (
                <button 
                  onClick={handleDelete}
                  className="px-3 py-1.5 flex items-center justify-center gap-1.5 rounded-lg border border-black dark:border-slate-700 bg-white dark:bg-slate-800 text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-[10px] font-bold uppercase tracking-wider transition-all active:scale-95 w-20"
                  title="Hapus Pelajaran"
                >
                  <i className="fas fa-trash-alt"></i>
                  Hapus
                </button>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3 mt-1.5 text-sm font-medium text-gray-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <i className="far fa-clock text-indigo-400 dark:text-indigo-500"></i>
              Mulai: {item.startTime}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleCard;
