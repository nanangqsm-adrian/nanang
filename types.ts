
export interface ScheduleItem {
  id: string;
  subject: string;
  startTime: string; // HH:mm format
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: number;
}

export type DayOfWeek = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu';

export interface WeeklySchedule {
  [key: string]: ScheduleItem[];
}

export interface GeminiTip {
  subject: string;
  tip: string;
  preparation: string;
}

export interface UserProfile {
  name: string;
  className: string;
  schoolName: string;
}
