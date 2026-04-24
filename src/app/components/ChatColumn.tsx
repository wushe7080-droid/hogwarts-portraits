import React, { useState, useRef, useEffect, useMemo } from 'react';
import { OrnateFrame } from './OrnateFrame';
import { TypewriterText } from './TypewriterText';
import { Send, MessageSquare } from 'lucide-react';
import type { ChatMessage } from '../App';

interface ChatColumnProps {
  messages: ChatMessage[];
  onSend: (text: string) => void;
  isLoading: boolean;
}

export function ChatColumn({ messages, onSend, isLoading }: ChatColumnProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 自动滚到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    onSend(input.trim());
    setInput('');
  };

  return (
    <OrnateFrame className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#c9943e]/30">
        <div className="flex items-center gap-2">
          <MessageSquare size={20} className="text-[#c9943e]" />
          <h2 className="text-xl font-bold tracking-widest text-[#c9943e]">诺诺的魔法画像</h2>
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto touch-pan-y space-y-4 pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#c9943e]/30 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-[#c9943e]/50">
        {messages.map((msg, idx) => (
          <div
            key={msg.id}
            className={`flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            <div className="flex-shrink-0 mt-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 text-xs font-bold ${
                  msg.sender === 'nono'
                    ? 'border-[#c0392b] bg-[#c0392b]/20 text-[#c0392b]'
                    : 'border-[#2a9d8f] bg-[#2a9d8f]/20 text-[#2a9d8f]'
                }`}
              >
                {msg.sender === 'nono' ? '瞳' : '你'}
              </div>
            </div>

            {/* Message Bubble */}
            <div className={`flex flex-col max-w-[75%] ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <span
                className="text-xs font-semibold tracking-wider mb-1"
                style={{ color: msg.sender === 'nono' ? '#c0392b' : '#2a9d8f' }}
              >
                {msg.sender === 'nono' ? '诺诺' : '你'}
              </span>
              <div
                className={`px-4 py-2.5 rounded-lg text-sm leading-relaxed backdrop-blur-sm shadow-md ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-l from-[#2a9d8f]/20 to-[#1a0a0a]/60 border border-[#2a9d8f]/40 text-[#f5ebd9] rounded-tr-none'
                    : 'bg-gradient-to-r from-[#c0392b]/15 to-[#1a0a0a]/60 border border-[#c0392b]/30 text-[#e0d6c8] rounded-tl-none'
                }`}
              >
                {msg.sender === 'nono' && idx === messages.length - 1 && idx > 0 ? (
                  <TypewriterText text={msg.text} speed={25} />
                ) : (
                  msg.text
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex gap-3">
            <div className="flex-shrink-0 mt-1">
              <div className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-[#c0392b] bg-[#c0392b]/20 text-[#c0392b] text-xs font-bold">
                瞳
              </div>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-xs font-semibold tracking-wider mb-1 text-[#c0392b]">诺诺</span>
              <div className="px-4 py-2.5 rounded-lg rounded-tl-none bg-gradient-to-r from-[#c0392b]/15 to-[#1a0a0a]/60 border border-[#c0392b]/30 text-[#b8a080] text-sm">
                <span className="animate-pulse">正在思考…</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="mt-4 pt-4 border-t border-[#c9943e]/30">
        <div className="relative flex items-center bg-[#0a0404]/80 border border-[#c9943e]/40 p-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isLoading ? '诺诺正在回复…' : '输入消息…'}
            disabled={isLoading}
            className="flex-1 bg-transparent border-none outline-none text-[#e0d6c8] placeholder-[#c9943e]/40 px-3 text-sm disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-2 text-[#1a0a0a] bg-gradient-to-r from-[#c9943e] to-[#b37f2a] hover:from-[#e3b25f] hover:to-[#c9943e] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </OrnateFrame>
  );
}
