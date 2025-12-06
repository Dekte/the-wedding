import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SakuraOverlay: React.FC = () => {
  const [petals, setPetals] = useState<number[]>([]);

  useEffect(() => {
    // Generate static IDs for petals
    const petalIds = Array.from({ length: 20 }, (_, i) => i);
    setPetals(petalIds);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden h-full w-full">
      {petals.map((id) => (
        <motion.div
          key={id}
          initial={{
            y: -20,
            x: Math.random() * window.innerWidth,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            y: window.innerHeight + 100,
            x: Math.random() * window.innerWidth + (Math.random() > 0.5 ? 100 : -100),
            opacity: [0, 0.8, 0],
            rotate: 360,
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear"
          }}
          className="absolute w-4 h-4 bg-pink-200 rounded-full opacity-60 blur-[1px]"
          style={{
            borderTopRightRadius: '0',
            borderBottomLeftRadius: '0',
            backgroundColor: '#ffc1cc'
          }}
        />
      ))}
    </div>
  );
};

export default SakuraOverlay;