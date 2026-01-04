
import React, { useState, useEffect } from 'react';
import { ScheduleItem } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: ScheduleItem) => void;
  onDelete?: (id: string) => void;
  initialData?: ScheduleItem | null;
}

const COLORS = [
  { name: 'Blue', value: 'bg-blue-500' },
  { name: 'Green', value: 'bg-green-500' },
  { name: 'Purple', value: 'bg-purple-500' },
  { name: 'Emerald', value: 'bg-emerald-500' },
  { name: 'Orange', value: 'bg-orange-500' },
  { name: 'Rose', value: 'bg-rose-500' },
  { name: 'Indigo', value: 'bg-indigo-500' },
  { name: 'Pink', value: 'bg-pink-500' },
  { name: 'Teal', value: 'bg-teal-500' },
  { name: 'Amber', value: 'bg-amber-600' },
];

const ScheduleModal: React.FC<Props> = ({ isOpen, onClose, onSave, onDelete, initialData }) => {
  const [formData, setFormData] = useState<Partial<ScheduleItem>>({
    subject: '',
    startTime: '07:30',
    color: 'bg-blue-500'
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        subject: '',
        startTime: '07:30',
        color: 'bg-blue-500'
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: initialData?.id || Date.now().toString(),
    } as ScheduleItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 dark:bg-black/80 backdrop-blur-sm transition-opacity">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden border-t border-x sm:border border-black dark:border-slate-800 animate-in slide-in-from-bottom duration-300">
        <div className="p-6 border-b border-black dark:border-slate-800 flex justify-between items-center shrink-0">
          <h2 className="text-xl font-bold text-black dark:text-white">
            {initialData ? 'Edit Pelajaran' : 'Tambah Pelajaran'}
          </h2>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <i className="fas fa-times text-xl text-slate-400 dark:text-slate-500"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto bg-white dark:bg-slate-900">
          <div>
            <label className="block text-sm font-bold mb-2 text-black dark:text-slate-200">Mata Pelajaran</label>
            <input
              required
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-black dark:border-slate-700 bg-white dark:bg-slate-800 text-black dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400"
              placeholder="Contoh: Matematika"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2 text-black dark:text-slate-200">Jam Mulai</label>
            <input
              required
              type="time"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-black dark:border-slate-700 bg-white dark:bg-slate-800 text-black dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2 text-black dark:text-slate-200">Warna Kartu</label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, color: color.value })}
                  className={`w-8 h-8 rounded-full ${color.value} transition-transform ${
                    formData.color === color.value ? 'scale-125 ring-2 ring-offset-2 ring-black dark:ring-white' : 'hover:scale-110'
                  }`}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-95"
            >
              Simpan Pelajaran
            </button>
            {initialData && onDelete && (
              <button
                type="button"
                onClick={() => {
                  if (confirm('Hapus mata pelajaran ini?')) {
                    onDelete(initialData.id);
                    onClose();
                  }
                }}
                className="w-full py-3 text-rose-500 dark:text-rose-400 font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-2xl transition-all"
              >
                Hapus Pelajaran
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleModal;
