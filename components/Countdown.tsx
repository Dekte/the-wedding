
import React, { useEffect, useState } from 'react';
import { TimeLeft } from '../types';
import { config } from '../config';

const Countdown: React.FC = () => {
  const calculateTimeLeft = (): TimeLeft => {
    const weddingDate = new Date(config.weddingDate);
    const difference = +weddingDate - +new Date();
    
    let timeLeft: TimeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeBox = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center mx-2 md:mx-4">
      <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center border border-ink/30 relative">
         {/* Ink splash background simulated with CSS */}
         <div className="absolute inset-0 bg-gray-200 opacity-20 transform rotate-45 scale-75 blur-sm rounded-full"></div>
         <span className="text-2xl md:text-3xl font-serif z-10">{value}</span>
      </div>
      <span className="text-xs uppercase tracking-widest mt-2 font-chinese">{label}</span>
    </div>
  );

  return (
    <div className="flex justify-center py-8">
      <TimeBox value={timeLeft.days} label="Hari" />
      <TimeBox value={timeLeft.hours} label="Jam" />
      <TimeBox value={timeLeft.minutes} label="Menit" />
      <TimeBox value={timeLeft.seconds} label="Detik" />
    </div>
  );
};

export default Countdown;
