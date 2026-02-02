
import React, { useMemo } from 'react';

interface Props {
  count: number;
}

const BackgroundHearts: React.FC<Props> = ({ count }) => {
  const hearts = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * (40 - 15) + 15,
      duration: Math.random() * (15 - 8) + 8,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.4 + 0.1,
      type: i % 3 === 0 ? '❤️' : i % 3 === 1 ? '💖' : '💗'
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart-particle select-none"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            opacity: heart.opacity,
          }}
        >
          {heart.type}
        </div>
      ))}
    </div>
  );
};

export default BackgroundHearts;
