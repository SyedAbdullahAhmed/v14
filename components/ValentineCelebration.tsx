
import React from 'react';
import { CelebrationData } from '../types';

interface Props {
  data: CelebrationData | null;
  isLoading: boolean;
}

const ValentineCelebration: React.FC<Props> = ({ data, isLoading }) => {
  return (
    <div className="z-10 text-center max-w-2xl px-6 animate-in fade-in zoom-in duration-1000">
      <div className="mb-10">
        <div className="relative inline-block">
          <img 
            src="https://picsum.photos/seed/celebrate-love/600/400" 
            alt="Celebrating Love" 
            className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md mx-auto transform -rotate-2 hover:rotate-0 transition-transform duration-500"
          />
          <div className="absolute -top-6 -right-6 bg-yellow-400 p-4 rounded-full shadow-lg animate-bounce">
            <span className="text-3xl">🎉</span>
          </div>
          <div className="absolute -bottom-6 -left-6 bg-rose-500 p-4 rounded-full shadow-lg animate-pulse">
            <span className="text-3xl">💖</span>
          </div>
        </div>
      </div>

      <h2 className="text-4xl md:text-6xl font-title text-rose-600 mb-6 drop-shadow-sm">
        Yay! I'm the luckiest!
      </h2>

      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-rose-100 mb-8 transform hover:scale-[1.02] transition-transform">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-rose-400 font-romantic text-xl">Writing you a special message...</p>
          </div>
        ) : (
          <>
            <p className="text-2xl md:text-3xl font-romantic text-rose-700 italic mb-6 leading-relaxed whitespace-pre-line">
              "{data?.poem || 'Loading your poem...'}"
            </p>
            <div className="h-px bg-rose-200 w-24 mx-auto mb-6"></div>
            <p className="text-lg text-rose-500 font-medium">
              {data?.reason}
            </p>
          </>
        )}
      </div>

      <button
        onClick={() => window.location.reload()}
        className="text-rose-400 hover:text-rose-600 font-medium underline transition-colors"
      >
        I want to see the question again!
      </button>
    </div>
  );
};

export default ValentineCelebration;
