
import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (profile: UserProfile) => void;
  initialData: UserProfile;
}

const ProfileModal: React.FC<Props> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState<UserProfile>(initialData);

  useEffect(() => {
    setFormData(initialData);
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.className && formData.schoolName) {
      onSave(formData);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 dark:bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-black dark:border-slate-800 animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-black dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-900 shrink-0">
          <h2 className="text-xl font-bold text-black dark:text-white flex items-center gap-2">
            <i className="fas fa-user-circle text-indigo-600 dark:text-indigo-400"></i>
            Edit Profil
          </h2>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <i className="fas fa-times text-xl text-slate-400 dark:text-slate-500"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5 bg-white dark:bg-slate-900">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-2 border border-black/10 dark:border-white/10">
              <span className="text-3xl font-black">{formData.name.charAt(0).toUpperCase() || '?'}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">Identitas Siswa</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-black dark:text-slate-200 mb-2 uppercase tracking-wider">Nama Lengkap</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <i className="fas fa-user text-sm"></i>
              </span>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-black dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-black dark:text-white font-bold placeholder:text-slate-400"
                placeholder="Nama kamu"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-black dark:text-slate-200 mb-2 uppercase tracking-wider">Kelas</label>
              <input
                required
                type="text"
                value={formData.className}
                onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-black dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-black dark:text-white font-bold placeholder:text-slate-400"
                placeholder="12 MIPA 1"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-black dark:text-slate-200 mb-2 uppercase tracking-wider">Sekolah</label>
              <input
                required
                type="text"
                value={formData.schoolName}
                onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-black dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-black dark:text-white font-bold placeholder:text-slate-400"
                placeholder="SMA Negeri..."
              />
            </div>
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 dark:shadow-none transition-all active:scale-95"
            >
              Simpan Perubahan
            </button>
            <button
              type="button"
              onClick={() => {
                if (confirm('Yakin ingin mereset aplikasi? Semua data jadwal dan tugas akan hilang.')) {
                  localStorage.clear();
                  window.location.reload();
                }
              }}
              className="w-full py-2 text-rose-500 dark:text-rose-400 font-bold text-xs hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all"
            >
              Reset Semua Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;
