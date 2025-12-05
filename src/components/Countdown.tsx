'use client';

import { useState, useEffect } from 'react';
import { REVEAL_DATE } from '@/core/config';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = REVEAL_DATE.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute top-4 right-4 pointer-events-none">
       <div className="bg-primary/80 backdrop-blur-md p-4 rounded-lg text-white text-center shadow-lg border border-white/10">
         <div className="text-xs uppercase tracking-widest mb-1 opacity-80">Sonuçlara Kalan</div>
         <div className="text-2xl font-mono font-bold">
            {timeLeft.days}g {timeLeft.hours}s {timeLeft.minutes}d {timeLeft.seconds}s
         </div>
       </div>
    </div>
  );
}
