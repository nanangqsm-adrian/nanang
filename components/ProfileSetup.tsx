
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface Props {
  onSave: (profile: UserProfile) => void;
}

const ProfileSetup: React.FC<Props> = ({ onSave }) => {
  const [formData, setFormData] = useState<UserProfile>({
    name: '',
    className: '',
    schoolName: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.className && formData.schoolName) {
      onSave(formData);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center p-6 overflow-y-auto">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border border-black">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-indigo-200">
            <i className="fas fa-graduation-cap text-white text-3xl"></i>
          </div>
          <h1 className="text-2xl font-bold text-black">Selamat Datang!</h1>
          <p className="text-slate-800 mt-2">Lengkapi profil sekolahmu untuk memulai menggunakan SmartJadwal.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-black mb-2">Nama Lengkap</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <i className="fas fa-user"></i>
              </span>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-white border border-black rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-black placeholder:text-slate-400"
                placeholder="Masukkan nama kamu"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-black mb-2">Kelas</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <i className="fas fa-chalkboard-teacher"></i>
              </span>
              <input
                required
                type="text"
                value={formData.className}
                onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-white border border-black rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-black placeholder:text-slate-400"
                placeholder="Contoh: 12 MIPA 1"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-black mb-2">Nama Sekolah</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <i className="fas fa-school"></i>
              </span>
              <input
                required
                type="text"
                value={formData.schoolName}
                onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-white border border-black rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-black placeholder:text-slate-400"
                placeholder="Contoh: SMA Negeri 1"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 transition-all mt-4 transform active:scale-95"
          >
            Mulai Sekarang
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;
