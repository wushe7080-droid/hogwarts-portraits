import React, { useState, useEffect, useRef } from 'react';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

export function TypewriterText({ text, speed = 30, onComplete }: TypewriterTextProps) {
  const [displayedLen, setDisplayedLen] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    setDisplayedLen(0);
    completedRef.current = false;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      if (i >= text.length) {
        clearInterval(timer);
        setDisplayedLen(text.length);
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete?.();
        }
      } else {
        setDisplayedLen(i);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  const isTyping = displayedLen < text.length;

  return (
    <span>
      {text.slice(0, displayedLen)}
      {isTyping && (
        <span className="inline-block w-[2px] h-[1em] bg-[#c9943e] ml-0.5 align-middle animate-pulse" />
      )}
    </span>
  );
}
