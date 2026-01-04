
import React, { useState } from 'react';
import { Task } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id' | 'isCompleted' | 'createdAt'>) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const TaskModal: React.FC<Props> = ({ isOpen, onClose, tasks, onAddTask, onToggleTask, onDeleteTask }) => {
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim()) {
      onAddTask({ title: newTitle, description: newDesc });
      setNewTitle('');
      setNewDesc('');
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md transition-opacity">
      <div className="bg-slate-50 dark:bg-slate-900 w-full max-w-md h-[85vh] sm:h-auto sm:max-h-[80vh] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300 border-t border-x sm:border border-black dark:border-slate-800">
        
        {/* Header */}
        <div className="p-6 bg-white dark:bg-slate-900 border-b border-black dark:border-slate-800 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-xl font-bold text-black dark:text-white flex items-center gap-2">
              <i className="fas fa-tasks text-indigo-600 dark:text-indigo-400"></i>
              Daftar Tugas & Note
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">Kelola tugas sekolah dan catatan harianmu</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <i className="fas fa-times text-xl text-slate-400 dark:text-slate-500"></i>
          </button>
        </div>

        {/* Task List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50 dark:bg-slate-950">
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 opacity-40 dark:opacity-20 text-black dark:text-white">
              <i className="fas fa-clipboard-list text-5xl mb-4"></i>
              <p className="font-medium italic">Belum ada tugas atau catatan.</p>
            </div>
          ) : (
            tasks.map(task => (
              <div 
                key={task.id} 
                className={`p-4 rounded-2xl border border-black dark:border-slate-800 transition-all ${task.isCompleted ? 'bg-slate-100 dark:bg-slate-800/50 opacity-60' : 'bg-white dark:bg-slate-900 shadow-sm'}`}
              >
                <div className="flex gap-3 items-start">
                  <button 
                    onClick={() => onToggleTask(task.id)}
                    className={`mt-1 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors ${task.isCompleted ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800'}`}
                  >
                    {task.isCompleted && <i className="fas fa-check text-[10px]"></i>}
                  </button>
                  <div className="flex-1">
                    <h4 className={`font-bold text-sm ${task.isCompleted ? 'line-through text-slate-500 dark:text-slate-500' : 'text-slate-800 dark:text-slate-200'}`}>
                      {task.title}
                    </h4>
                    {task.description && (
                      <p className={`text-xs mt-1 font-medium ${task.isCompleted ? 'line-through text-slate-400' : 'text-slate-600 dark:text-slate-400'}`}>
                        {task.description}
                      </p>
                    )}
                  </div>
                  <button 
                    onClick={() => onDeleteTask(task.id)}
                    className="text-slate-300 hover:text-rose-500 transition-colors p-1"
                  >
                    <i className="fas fa-trash-alt text-sm"></i>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input Form */}
        <div className="p-6 bg-white dark:bg-slate-900 border-t border-black dark:border-slate-800 shrink-0">
          <form onSubmit={handleSubmit} className="space-y-3">
            <input 
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Judul tugas atau note..."
              className="w-full px-4 py-3 rounded-xl border border-black dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-black dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
            <div className="flex gap-2">
              <input 
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Deskripsi singkat (opsional)"
                className="flex-1 px-4 py-3 rounded-xl border border-black dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-black dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
              <button 
                type="submit"
                disabled={!newTitle.trim()}
                className="px-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 dark:shadow-none disabled:opacity-50 active:scale-95 transition-all"
              >
                Tambah
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
