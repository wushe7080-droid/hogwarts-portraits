import React from 'react';
import { OrnateFrame } from './OrnateFrame';
import { Scroll } from 'lucide-react';
import type { SocialPost } from '../App';

interface SocialColumnProps {
  posts: SocialPost[];
}

export function SocialColumn({ posts }: SocialColumnProps) {
  return (
    <OrnateFrame className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#c9943e]/30">
        <div className="flex items-center gap-2">
          <Scroll size={20} className="text-[#c9943e]" />
          <h2 className="text-xl font-bold tracking-widest text-[#c9943e]">诺诺的朋友圈</h2>
        </div>
        <div className="flex gap-1 text-[#c9943e] text-xs px-2 py-0.5 border border-[#c9943e]/40 rounded-full">
          卡塞尔
        </div>
      </div>

      {/* Feed List */}
      <div className="flex-1 overflow-y-auto touch-pan-y space-y-4 pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#c9943e]/30 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-[#c9943e]/50">

        {posts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-4xl mb-4 opacity-30">🌙</div>
            <p className="text-[#b8a080] text-sm leading-relaxed">
              诺诺还没有发过动态…
            </p>
            <p className="text-[#b8a080]/60 text-xs mt-2">
              和她聊天触发情绪后会出现哦
            </p>
          </div>
        )}

        {posts.map((post) => (
          <div
            key={post.id}
            className="group relative flex flex-col p-4 rounded-lg border border-[#c9943e]/20 bg-[#c9943e]/5 hover:bg-[#c9943e]/10 transition-all cursor-default overflow-hidden backdrop-blur-sm shadow-[0_4px_10px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-bottom-2 duration-300"
          >
            {/* Post Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center border-2 border-[#c0392b] bg-[#c0392b]/20 text-[#c0392b] text-xs font-bold flex-shrink-0">
                瞳
              </div>
              <div className="flex-1">
                <span className="text-sm font-bold tracking-wide text-[#c9943e]">陈墨瞳</span>
                <span className="text-[10px] text-[#e0d6c8]/40 ml-2">@nono</span>
              </div>
              <span className="text-[10px] text-[#e0d6c8]/50 tracking-wider">{post.time}</span>
            </div>

            {/* Post Content */}
            <p className="text-sm text-[#e0d6c8]/90 leading-relaxed pl-12">
              {post.content}
            </p>

            {/* Bottom edge glow hover effect */}
            <div className="absolute bottom-0 left-0 right-0 h-px w-0 group-hover:w-full transition-all duration-300 bg-[#c9943e]" />
          </div>
        ))}
      </div>
    </OrnateFrame>
  );
}
