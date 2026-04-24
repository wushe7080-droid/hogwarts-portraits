import React, { useState, useEffect } from 'react';
import { OrnateFrame } from './OrnateFrame';

const MOOD_MAP: Record<number, { label: string; emoji: string; image: string; glowColor: string; glowShadow: string }> = {
  0: { label: '悲伤', emoji: '😢', image: '/images/sad.jpg', glowColor: 'rgba(108,122,137,0.3)', glowShadow: '0 0 25px rgba(108,122,137,0.4), 0 0 50px rgba(108,122,137,0.15)' },
  1: { label: '愤怒', emoji: '😠', image: '/images/angry.jpg', glowColor: 'rgba(192,57,43,0.4)', glowShadow: '0 0 30px rgba(192,57,43,0.5), 0 0 60px rgba(192,57,43,0.2)' },
  5: { label: '平静', emoji: '😌', image: '/images/neutral.jpg', glowColor: 'rgba(201,148,62,0.3)', glowShadow: '0 0 20px rgba(201,148,62,0.25), 0 0 40px rgba(201,148,62,0.1)' },
  10: { label: '开心', emoji: '😊', image: '/images/happy.jpg', glowColor: 'rgba(243,156,18,0.4)', glowShadow: '0 0 35px rgba(243,156,18,0.5), 0 0 70px rgba(243,156,18,0.2)' },
};

interface PortraitColumnProps {
  score: number;
}

export function PortraitColumn({ score }: PortraitColumnProps) {
  const mood = MOOD_MAP[score] || MOOD_MAP[5];
  const [fading, setFading] = useState(false);
  const [currentImage, setCurrentImage] = useState(mood.image);

  useEffect(() => {
    if (mood.image !== currentImage) {
      setFading(true);
      const timer = setTimeout(() => {
        setCurrentImage(mood.image);
        setFading(false);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [mood.image, currentImage]);

  return (
    <div className="flex flex-col h-full px-4">
      {/* Character Name Header */}
      <div className="text-center mb-6 relative">
        <h1 className="text-4xl font-extrabold tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-[#c9943e] via-[#f5d082] to-[#c9943e] drop-shadow-[0_2px_4px_rgba(201,148,62,0.4)]">
          陈 墨 瞳
        </h1>
        <div className="flex justify-center items-center gap-2 mt-2">
          <div className="h-px w-16 bg-gradient-to-l from-[#c0392b] to-transparent"></div>
          <span className="text-[#c0392b] font-semibold text-sm tracking-widest">「诺诺」· 龙族 · 卡塞尔学院</span>
          <div className="h-px w-16 bg-gradient-to-r from-[#c0392b] to-transparent"></div>
        </div>
      </div>

      {/* Main Portrait Area */}
      <div className="flex-1 flex flex-col justify-center items-center relative">
        {/* Glow behind portrait */}
        <div
          className="absolute inset-0 -z-10 blur-xl transition-all duration-700"
          style={{ background: `radial-gradient(circle at center, ${mood.glowColor} 0%, transparent 60%)` }}
        ></div>

        <OrnateFrame
          className={`w-full max-w-sm h-3/4 mx-auto rounded-xl overflow-hidden transition-shadow duration-700 ${score === 5 ? 'portrait-breathe' : ''}`}
          innerClassName="p-0"
          style={{ boxShadow: mood.glowShadow }}
        >
          <div className="relative w-full h-full">
            <img
              src={currentImage}
              alt="陈墨瞳"
              className={`w-full h-full object-cover rounded transition-opacity duration-400 ${fading ? 'opacity-0' : 'opacity-100'}`}
              onError={(e) => {
                // 图片加载失败时显示占位
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            {/* Fallback placeholder */}
            <div className="absolute inset-0 flex items-center justify-center bg-[#2a1111]/60 text-[#c9943e] text-sm -z-10">
              [ 将表情图片放到 public/images/ ]
            </div>

            {/* Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0a0a] via-transparent to-[#1a0a0a]/30 rounded pointer-events-none"></div>
          </div>
        </OrnateFrame>

        {/* Mood Indicator */}
        <div className="mt-8 flex items-center gap-3 px-6 py-3 bg-[#1a0a0a]/80 backdrop-blur-md border border-[#c9943e]/30 rounded-full">
          <span className="text-xl">{mood.emoji}</span>
          <span className="text-[#c9943e] text-sm tracking-wider font-semibold">当前情绪：{mood.label}</span>
          <div
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: mood.glowColor.replace(/[^,]+\)$/, '1)') }}
          ></div>
        </div>
      </div>
    </div>
  );
}
