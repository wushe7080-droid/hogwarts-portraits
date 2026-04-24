import React, { useState, useCallback } from 'react';
import { ChatColumn } from './components/ChatColumn';
import { PortraitColumn } from './components/PortraitColumn';
import { SocialColumn } from './components/SocialColumn';
import { sendMessageWithTimeout, DifyAPIError } from '../services/difyApi';

export interface ChatMessage {
  id: number;
  sender: 'user' | 'nono';
  text: string;
}

export interface SocialPost {
  id: number;
  content: string;
  time: string;
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'nono',
      text: '哟，新人？我是陈墨瞳，你可以叫我诺诺。有什么想聊的，尽管说。',
    },
  ]);
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [score, setScore] = useState<number>(5);
  const [error, setError] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  // 添加用户消息到聊天列表
  const addUserMessage = useCallback((text: string) => {
    setMessages((prev) => [...prev, { id: Date.now(), sender: 'user', text }]);
  }, []);

  // 添加诺诺回复到聊天列表
  const addNonoReply = useCallback((text: string) => {
    setMessages((prev) => [...prev, { id: Date.now(), sender: 'nono', text }]);
  }, []);

  // 添加社交帖子
  const addPost = useCallback((content: string) => {
    if (!content || content.trim() === '') return;
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    setPosts((prev) => [{ id: Date.now(), content, time: timeStr }, ...prev]);
  }, []);

  // 发送消息（真实 Dify API）
  const handleSend = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;

      setError(null);
      addUserMessage(text);
      setIsLoading(true);

      try {
        const result = await sendMessageWithTimeout(text, conversationId);

        // 更新对话 ID（保持上下文）
        setConversationId(result.conversationId);

        // 显示诺诺回复
        addNonoReply(result.data.nono_chat);

        // 更新情绪值（切换画像）
        setScore(result.data.nono_score);

        // 如果有帖子，添加到社交区
        if (result.data.nono_post) {
          addPost(result.data.nono_post);
        }
      } catch (err) {
        let msg = '连接失败，请重试';
        if (err instanceof DifyAPIError) {
          msg = err.message;
        } else if (err instanceof Error) {
          msg = err.message;
        }
        setError(msg);
        addNonoReply(`[系统] ${msg}`);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, conversationId, addUserMessage, addNonoReply, addPost]
  );

  return (
    <div className="min-h-screen bg-[#1a0a0a] text-[#e0d6c8] font-serif relative overflow-hidden flex items-center justify-center">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-[#c0392b]/5 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#2a9d8f]/5 rounded-full blur-[80px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-[#c9943e]/5 rounded-full blur-[120px]"></div>

        {/* Ornate corner global frames - hidden on mobile */}
        <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-[#c9943e]/20 m-6 hidden lg:block"></div>
        <div className="absolute top-0 right-0 w-32 h-32 border-t-4 border-r-4 border-[#c9943e]/20 m-6 hidden lg:block"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 border-b-4 border-l-4 border-[#c9943e]/20 m-6 hidden lg:block"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-[#c9943e]/20 m-6 hidden lg:block"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1440px] min-h-screen lg:min-h-0 lg:h-screen lg:max-h-[900px] mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-6 p-6 xl:p-8 overflow-y-auto lg:overflow-hidden">
        {/* Left Column: Chat */}
        <div className="lg:col-span-3 h-[60vh] lg:h-full min-h-0 flex flex-col">
          <ChatColumn messages={messages} onSend={handleSend} isLoading={isLoading} />
        </div>

        {/* Center Column: Portrait */}
        <div className="lg:col-span-6 h-[70vh] lg:h-full min-h-0 flex flex-col overflow-y-auto">
          <PortraitColumn score={score} />
        </div>

        {/* Right Column: Social Feed */}
        <div className="lg:col-span-3 h-[50vh] lg:h-full min-h-0 flex flex-col">
          <SocialColumn posts={posts} />
        </div>
      </div>
    </div>
  );
}
