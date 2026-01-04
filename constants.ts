
import { WeeklySchedule } from './types';

export const DAYS: string[] = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export const DEFAULT_SCHEDULE: WeeklySchedule = {
  'Senin': [
    { id: '1', subject: 'Matematika', startTime: '07:30', color: 'bg-blue-500' },
    { id: '2', subject: 'Bahasa Indonesia', startTime: '09:15', color: 'bg-green-500' },
    { id: '3', subject: 'Fisika', startTime: '11:00', color: 'bg-purple-500' }
  ],
  'Selasa': [
    { id: '4', subject: 'Biologi', startTime: '07:30', color: 'bg-emerald-500' },
    { id: '5', subject: 'Kimia', startTime: '09:15', color: 'bg-orange-500' },
    { id: '6', subject: 'Sejarah', startTime: '11:00', color: 'bg-amber-600' }
  ],
  'Rabu': [
    { id: '7', subject: 'Ekonomi', startTime: '07:30', color: 'bg-rose-500' },
    { id: '8', subject: 'Geografi', startTime: '09:15', color: 'bg-indigo-500' },
    { id: '9', subject: 'Sosiologi', startTime: '11:00', color: 'bg-violet-500' }
  ],
  'Kamis': [
    { id: '10', subject: 'Bahasa Inggris', startTime: '07:30', color: 'bg-sky-500' },
    { id: '11', subject: 'PJOK', startTime: '09:15', color: 'bg-teal-500' },
    { id: '12', subject: 'Seni Budaya', startTime: '11:00', color: 'bg-pink-500' }
  ],
  'Jumat': [
    { id: '13', subject: 'Agama', startTime: '07:30', color: 'bg-cyan-600' },
    { id: '14', subject: 'PKn', startTime: '09:15', color: 'bg-lime-600' }
  ],
  'Sabtu': [],
  'Minggu': []
};
