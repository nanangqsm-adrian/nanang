
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { WeeklySchedule, ScheduleItem, GeminiTip, UserProfile, Task } from './types';
import { DAYS, DEFAULT_SCHEDULE } from './constants';
import TimeDisplay from './components/TimeDisplay';
import ScheduleCard from './components/ScheduleCard';
import GeminiAdvicePanel from './components/GeminiAdvicePanel';
import ScheduleModal from './components/ScheduleModal';
import ProfileSetup from './components/ProfileSetup';
import ProfileModal from './components/ProfileModal';
import TaskModal from './components/TaskModal';
import { getGeminiAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const currentDayName = DAYS[currentDate.getDay()];
  const tomorrowDayIndex = (currentDate.getDay() + 1) % 7;
  const tomorrowDayName = DAYS[tomorrowDayIndex];

  const [schedule, setSchedule] = useState<WeeklySchedule>(() => {
    const saved = localStorage.getItem('school_schedule');
    return saved ? JSON.parse(saved) : DEFAULT_SCHEDULE;
  });
  
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('user_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('user_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('dark_mode');
    return saved ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Set default view to Tomorrow as requested
  const [selectedDay, setSelectedDay] = useState<string>(tomorrowDayName);
  const [tomorrowTips, setTomorrowTips] = useState<GeminiTip[]>([]);
  const [isLoadingTips, setIsLoadingTips] = useState(false);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ScheduleItem | null>(null);

  const daySelectorRef = useRef<HTMLDivElement>(null);

  // Sync dark mode class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('dark_mode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Update date every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Persist schedule
  useEffect(() => {
    localStorage.setItem('school_schedule', JSON.stringify(schedule));
  }, [schedule]);

  // Persist tasks
  useEffect(() => {
    localStorage.setItem('user_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Persist user profile
  useEffect(() => {
    if (userProfile) {
      localStorage.setItem('user_profile', JSON.stringify(userProfile));
    }
  }, [userProfile]);

  const displaySchedule = schedule[selectedDay] || [];

  // Highlight active class
  const isClassActive = (item: ScheduleItem) => {
    if (selectedDay !== currentDayName) return false;
    
    const now = new Date();
    const [startH, startM] = item.startTime.split(':').map(Number);
    
    const startTimeDate = new Date();
    startTimeDate.setHours(startH, startM, 0);
    
    const endTimeDate = new Date(startTimeDate.getTime() + 90 * 60000); // Assume 90 mins

    return now >= startTimeDate && now <= endTimeDate;
  };

  const fetchTips = useCallback(async () => {
    if (selectedDay === tomorrowDayName && displaySchedule.length > 0) {
      setIsLoadingTips(true);
      const tips = await getGeminiAdvice(displaySchedule);
      setTomorrowTips(tips);
      setIsLoadingTips(false);
    } else if (selectedDay !== tomorrowDayName) {
      setTomorrowTips([]);
    }
  }, [selectedDay, displaySchedule, tomorrowDayName]);

  useEffect(() => {
    fetchTips();
  }, [selectedDay, fetchTips]);

  const handleEdit = (item: ScheduleItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleSaveItem = (item: ScheduleItem) => {
    const currentDaySchedule = schedule[selectedDay] || [];
    let newDaySchedule;
    const existingIndex = currentDaySchedule.findIndex(i => i.id === item.id);
    
    if (existingIndex > -1) {
      newDaySchedule = [...currentDaySchedule];
      newDaySchedule[existingIndex] = item;
    } else {
      newDaySchedule = [...currentDaySchedule, item];
    }

    newDaySchedule.sort((a, b) => a.startTime.localeCompare(b.startTime));
    setSchedule({ ...schedule, [selectedDay]: newDaySchedule });
  };

  const handleDeleteItem = (id: string) => {
    const currentDaySchedule = schedule[selectedDay] || [];
    setSchedule({ ...schedule, [selectedDay]: currentDaySchedule.filter(i => i.id !== id) });
  };

  // Task Handlers
  const handleAddTask = (taskData: Omit<Task, 'id' | 'isCompleted' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      isCompleted: false,
      createdAt: Date.now()
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  if (!userProfile) {
    return <ProfileSetup onSave={setUserProfile} />;
  }

  const jumpToDay = (dayName: string) => {
    setSelectedDay(dayName);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen pb-28 bg-slate-50 dark:bg-slate-950 relative overflow-x-hidden transition-colors duration-300">
      {/* Header Area */}
      <header className="px-6 pt-10 pb-4 bg-white dark:bg-slate-900 sticky top-0 z-20 border-b border-black dark:border-slate-800 transition-colors">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xl border border-black/10 dark:border-white/10">
              {userProfile.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white leading-none mb-1">{userProfile.name}</h1>
              <p className="text-gray-500 dark:text-slate-400 text-xs font-medium">
                Kelas {userProfile.className} • {userProfile.schoolName}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-black/5 dark:border-white/5"
              onClick={() => setIsDarkMode(!isDarkMode)}
              title="Toggle Tema"
            >
              <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-sm`}></i>
            </button>
            <button 
              className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-black/5 dark:border-white/5"
              onClick={() => setIsProfileModalOpen(true)}
              title="Edit Profil"
            >
              <i className="fas fa-user-edit text-sm"></i>
            </button>
          </div>
        </div>

        <TimeDisplay />

        {/* Quick Select Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => jumpToDay(currentDayName)}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold border border-black dark:border-slate-700 transition-all ${
              selectedDay === currentDayName 
                ? 'bg-black dark:bg-indigo-600 text-white' 
                : 'bg-white dark:bg-slate-800 text-black dark:text-white'
            }`}
          >
            Hari Ini
          </button>
          <button
            onClick={() => jumpToDay(tomorrowDayName)}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold border border-black dark:border-slate-700 transition-all ${
              selectedDay === tomorrowDayName 
                ? 'bg-black dark:bg-indigo-600 text-white' 
                : 'bg-white dark:bg-slate-800 text-black dark:text-white'
            }`}
          >
            Besok
          </button>
        </div>

        {/* Day Selector Scroll */}
        <div ref={daySelectorRef} className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {DAYS.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold border border-black dark:border-slate-700 transition-all ${
                selectedDay === day 
                  ? 'bg-indigo-600 text-white border-transparent' 
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="px-6 py-6 space-y-4">
        <div className="mb-2 flex justify-between items-center">
          <h4 className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">
            {displaySchedule.length > 0 ? `Total ${displaySchedule.length} Pelajaran • ${selectedDay}` : `Jadwal ${selectedDay}`}
          </h4>
        </div>

        {selectedDay === tomorrowDayName && displaySchedule.length > 0 && (
          <GeminiAdvicePanel tips={tomorrowTips} isLoading={isLoadingTips} />
        )}

        <div className="space-y-4">
          {displaySchedule.length > 0 ? (
            displaySchedule.map((item) => (
              <ScheduleCard 
                key={item.id} 
                item={item} 
                isActive={isClassActive(item)} 
                onEdit={handleEdit}
                onDelete={handleDeleteItem}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
              <div className="w-24 h-24 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 border border-black/10 dark:border-white/10">
                <i className="fas fa-calendar-plus text-3xl text-slate-400 dark:text-slate-600"></i>
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium italic mb-4">Tidak ada mata pelajaran di hari {selectedDay}.</p>
              <button 
                onClick={handleAddNew}
                className="px-6 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-bold border border-indigo-600/20 dark:border-indigo-400/20 transition-colors"
              >
                Tambah Pelajaran
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      <ScheduleModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveItem}
        onDelete={handleDeleteItem}
        initialData={editingItem}
      />

      <TaskModal 
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        tasks={tasks}
        onAddTask={handleAddTask}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />

      <ProfileModal 
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        initialData={userProfile}
        onSave={setUserProfile}
      />

      {/* Bottom Nav */}
      <nav className="fixed bottom-6 left-6 right-6 h-16 glass rounded-2xl flex items-center justify-around px-4 shadow-2xl z-30 border border-black dark:border-slate-800 transition-all">
        <button 
          onClick={() => jumpToDay(currentDayName)}
          className={`flex flex-col items-center justify-center gap-1 ${selectedDay === currentDayName ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <i className="fas fa-home text-lg"></i>
          <span className="text-[10px] font-bold">Hari Ini</span>
        </button>
        
        <button 
          onClick={() => setIsTaskModalOpen(true)}
          className={`relative flex flex-col items-center justify-center gap-1 ${isTaskModalOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <i className="fas fa-tasks text-lg"></i>
          <span className="text-[10px] font-bold">Tugas</span>
          {tasks.filter(t => !t.isCompleted).length > 0 && (
            <span className="absolute top-0 right-1 w-4 h-4 bg-rose-500 text-white text-[8px] flex items-center justify-center rounded-full border border-white dark:border-slate-900 shadow-sm">
              {tasks.filter(t => !t.isCompleted).length}
            </span>
          )}
        </button>

        <button 
          className="flex flex-col items-center justify-center gap-1 text-slate-400 dark:text-slate-500"
          onClick={handleAddNew}
        >
          <div className="w-10 h-10 bg-indigo-600 dark:bg-indigo-500 rounded-full flex items-center justify-center text-white -mt-10 shadow-lg border border-black/20 dark:border-white/10 active:scale-90 transition-transform">
            <i className="fas fa-plus"></i>
          </div>
          <span className="text-[10px] font-bold">Tambah</span>
        </button>

        <button 
          onClick={() => jumpToDay(tomorrowDayName)}
          className={`flex flex-col items-center justify-center gap-1 ${selectedDay === tomorrowDayName ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <i className="fas fa-calendar-day text-lg"></i>
          <span className="text-[10px] font-bold">Besok</span>
        </button>

        <button 
          onClick={() => setIsProfileModalOpen(true)}
          className={`flex flex-col items-center justify-center gap-1 ${isProfileModalOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <i className="fas fa-user text-lg"></i>
          <span className="text-[10px] font-bold">Profil</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
