'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

type Message = {
  id: number;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      content: '欢迎使用代码生成平台！请告诉我您想要实现的功能或系统。',
      isUser: false,
      timestamp: new Date()
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [previewUrl, setPreviewUrl] = useState('about:blank');

  // 自动滚动到最新消息
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      content: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Mock API response - in a real app, this would be a call to your backend
    setTimeout(() => {
      const aiMessage: Message = {
        id: messages.length + 2,
        content: `我收到了您的需求: "${inputMessage}"。我正在分析如何实现这个功能...`,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);

      // 模拟预览更新
      setPreviewUrl('https://example.com');
    }, 1000);
  };

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black">
      {/* 左侧聊天区域 */}
      <div className="flex flex-col w-1/2 border-r border-gray-200 dark:border-gray-800">
        {/* 顶部导航 */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <Link
            href="/"
            className="flex items-center text-lg font-semibold text-black dark:text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            返回首页
          </Link>
        </div>

        {/* 聊天消息区域 */}
        <div className="flex-1 overflow-y-auto p-4 bg-white dark:bg-black">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.isUser
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-black dark:text-white'
                  }`}
                >
                  <p>{message.content}</p>
                  <p className={`text-xs mt-1 ${message.isUser ? 'text-blue-200' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* 输入区域 */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <form onSubmit={handleSendMessage} className="flex items-center">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="输入您的需求..."
              className="flex-1 p-3 rounded-l-md border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-black dark:text-white"
            />
            <button
              type="submit"
              className="p-3 rounded-r-md bg-blue-600 hover:bg-blue-700 text-white"
            >
              发送
            </button>
          </form>
        </div>
      </div>

      {/* 右侧预览区域 */}
      <div className="w-1/2 bg-gray-100 dark:bg-gray-900">
        <div className="h-full w-full flex flex-col">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800">
            <h2 className="text-lg font-semibold text-black dark:text-white">实时预览</h2>
          </div>
          <div className="flex-1 p-4">
            <iframe
              src={previewUrl}
              className="w-full h-full border-0 rounded-md"
              title="代码预览"
              sandbox="allow-same-origin allow-scripts"
            />
          </div>
        </div>
      </div>
    </div>
  )
}