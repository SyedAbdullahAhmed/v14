
import React, { useState, useRef, useEffect } from 'react';
import { ButtonPosition } from '../types';

interface Props {
  onAccept: () => void;
}

const ValentineQuestion: React.FC<Props> = ({ onAccept }) => {
  const [noButtonPos, setNoButtonPos] = useState<ButtonPosition | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [clickCount, setClickCount] = useState(0);

  const moveNoButton = () => {
    const padding = 100;
    const maxX = window.innerWidth - padding;
    const maxY = window.innerHeight - padding;
    
    // Ensure it doesn't just jitter but actually jumps
    const newX = Math.random() * (maxX - padding) + padding / 2;
    const newY = Math.random() * (maxY - padding) + padding / 2;
    
    setNoButtonPos({ x: newX, y: newY });
    setClickCount(prev => prev + 1);
  };

  const getNoButtonText = () => {
    if (clickCount === 0) return "No";
    if (clickCount < 3) return "Are you sure?";
    if (clickCount < 6) return "Really??";
    if (clickCount < 10) return "Think again!";
    return "You can't catch me!";
  };

  return (
    <div ref={containerRef} className="z-10 text-center px-4">
      <div className="mb-8 transform hover:scale-105 transition-transform duration-300">
        <img 
          src="https://picsum.photos/seed/love-heart/400/300" 
          alt="Cute Valentine" 
          className="rounded-3xl shadow-2xl border-4 border-white mx-auto mb-6 w-64 h-64 object-cover"
        />
        <h1 className="text-5xl md:text-7xl font-title text-rose-600 mb-4 drop-shadow-md">
          Do you want to be my valentine?
        </h1>
        <p className="text-rose-400 font-romantic text-2xl md:text-3xl">
          I promise it will be magical...
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12 min-h-[100px]">
        <button
          onClick={onAccept}
          className="px-10 py-4 bg-rose-500 hover:bg-rose-600 text-white font-bold text-2xl rounded-full shadow-lg transform hover:scale-110 active:scale-95 transition-all duration-200 z-20"
        >
          Yes! ❤️
        </button>

        <button
          onMouseEnter={moveNoButton}
          onClick={moveNoButton}
          style={noButtonPos ? {
            position: 'fixed',
            left: `${noButtonPos.x}px`,
            top: `${noButtonPos.y}px`,
            transition: 'all 0.1s ease-out',
            zIndex: 50
          } : {}}
          className="px-8 py-4 bg-gray-200 text-gray-600 font-bold text-xl rounded-full shadow-md hover:bg-gray-300 transition-colors"
        >
          {getNoButtonText()}
        </button>
      </div>
    </div>
  );
};

export default ValentineQuestion;
