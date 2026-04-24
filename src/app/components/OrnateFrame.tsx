import React from 'react';

export function OrnateFrame({ 
  children, 
  className = '',
  innerClassName = '',
  style
}: { 
  children: React.ReactNode, 
  className?: string,
  innerClassName?: string,
  style?: React.CSSProperties
}) {
  return (
    <div className={`relative p-1.5 bg-[#1a0a0a]/60 backdrop-blur-md border border-[#c9943e]/30 shadow-[0_0_15px_rgba(201,148,62,0.1)] flex flex-col ${className}`} style={style}>
      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#c9943e]"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#c9943e]"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#c9943e]"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#c9943e]"></div>
      
      {/* Decorative inner corners */}
      <div className="absolute top-1 left-1 w-1.5 h-1.5 bg-[#c0392b]"></div>
      <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#c0392b]"></div>
      <div className="absolute bottom-1 left-1 w-1.5 h-1.5 bg-[#c0392b]"></div>
      <div className="absolute bottom-1 right-1 w-1.5 h-1.5 bg-[#c0392b]"></div>

      <div className={`relative flex-1 w-full border border-[#c9943e]/20 p-3 bg-gradient-to-b from-[#2a1111]/80 to-[#1a0a0a]/90 flex flex-col overflow-hidden min-h-0 ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}
