
import React, { useState, useEffect, useCallback } from 'react';
import { GoogleGenAI } from "@google/genai";
import BackgroundHearts from './components/BackgroundHearts';
import ValentineQuestion from './components/ValentineQuestion';
import ValentineCelebration from './components/ValentineCelebration';
import { CelebrationData } from './types';

const App: React.FC = () => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [celebrationData, setCelebrationData] = useState<CelebrationData | null>(null);

  const handleAccept = async () => {
    setIsLoading(true);
    setIsAccepted(true);

    // Trigger initial confetti
    // @ts-ignore
    window.confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ffffff']
    });

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Write a short, extremely romantic 4-line poem and a one-sentence sweet reason why being valentines is special. Format as JSON: { 'poem': '...', 'reason': '...' }",
        config: {
          responseMimeType: "application/json",
        }
      });

      const data = JSON.parse(response.text);
      setCelebrationData(data);
    } catch (error) {
      console.error("Failed to fetch romantic message:", error);
      setCelebrationData({
        poem: "Roses are red,\nViolets are blue,\nMy heart is happy,\nBecause I'm with you.",
        reason: "Every moment with you is a precious gift that I cherish deeply."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden transition-colors duration-1000 bg-rose-50">
      <BackgroundHearts count={20} />
      
      {!isAccepted ? (
        <ValentineQuestion onAccept={handleAccept} />
      ) : (
        <ValentineCelebration 
          data={celebrationData} 
          isLoading={isLoading} 
        />
      )}

      {/* Footer Branding */}
      <div className="absolute bottom-4 text-rose-300 text-sm font-romantic select-none">
        Made with ❤️ for you
      </div>
    </div>
  );
};

export default App;
