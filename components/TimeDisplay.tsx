
import React, { useState, useEffect } from 'react';

const TimeDisplay: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = currentTime.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const dateString = currentTime.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-600 to-blue-500 dark:from-indigo-700 dark:to-slate-800 text-white rounded-3xl shadow-xl mb-6 transition-all duration-300 border border-black/10 dark:border-white/10">
      <h2 className="text-4xl font-bold tracking-tight mb-1">{timeString}</h2>
      <p className="text-indigo-100 dark:text-indigo-200 font-medium opacity-90">{dateString}</p>
    </div>
  );
};

export default TimeDisplay;
