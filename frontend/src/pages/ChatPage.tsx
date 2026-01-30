import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ChatWindow from "@/components/ChatWindow";
import PreviewPanel from "@/components/PreviewPanel";
import CollaborationBar from "@/components/CollaborationBar";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { createClient } from '@metagptx/web-sdk';

const client = createClient();

export default function ChatPage() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userResponse = await client.auth.me();
        setUser(userResponse.data);
      } catch (error) {
        console.error('Auth check failed:', error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-950">
        <div className="text-slate-400">加载中...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-950">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">需要登录</h2>
          <p className="text-slate-400">请先登录以使用聊天功能</p>
          <Button 
            onClick={() => client.auth.toLogin()}
            className="bg-blue-600 hover:bg-blue-700"
          >
            立即登录
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-950">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-slate-400 hover:text-white"
            >
              {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
              <img 
                src="https://mgx-backend-cdn.metadl.com/generate/images/940135/2026-01-30/a8d187e2-b4aa-4760-b9a5-b71373339180.png" 
                alt="Logo" 
                className="h-8 w-8 rounded-lg"
              />
              <span className="text-lg font-semibold text-white">我的项目</span>
            </div>
          </div>
          <CollaborationBar />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Section */}
        <div 
          className={`${
            isSidebarOpen ? 'w-2/5' : 'w-0'
          } transition-all duration-300 border-r border-slate-800 bg-slate-900/30`}
        >
          {isSidebarOpen && <ChatWindow projectId="default" />}
        </div>

        {/* Preview Section */}
        <div className={`${isSidebarOpen ? 'w-3/5' : 'w-full'} transition-all duration-300`}>
          <PreviewPanel />
        </div>
      </div>
    </div>
  );
}