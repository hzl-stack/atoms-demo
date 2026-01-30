import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Loader2 } from "lucide-react";
import { createClient } from '@metagptx/web-sdk';
import { toast } from "sonner";

const client = createClient();

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

interface ChatWindowProps {
  projectId?: string;
}

export default function ChatWindow({ projectId = "default" }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userResponse = await client.auth.me();
        setUser(userResponse.data);
        await loadChatHistory();
      } catch (error) {
        console.error('Auth check failed:', error);
        setUser(null);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const loadChatHistory = async () => {
    try {
      const response = await client.entities.chat_messages.query({
        query: { project_id: projectId },
        sort: 'created_at',
        limit: 100
      });
      
      if (response.data?.items) {
        setMessages(response.data.items);
      }
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading || !user) {
      if (!user) {
        toast.error("请先登录后再发送消息");
      }
      return;
    }

    const userMessageContent = input;
    setInput("");
    setIsLoading(true);

    try {
      // Save user message to database
      const userMessageResponse = await client.entities.chat_messages.create({
        data: {
          project_id: projectId,
          role: "user",
          content: userMessageContent,
          created_at: new Date().toISOString()
        }
      });

      if (userMessageResponse.data) {
        setMessages(prev => [...prev, userMessageResponse.data]);
      }

      // Simulate AI response (in production, this would call your AI service)
      setTimeout(async () => {
        const aiContent = `我理解了你的需求:"${userMessageContent}"\n\n正在为你生成代码...\n\n我会创建以下文件:\n- index.html\n- styles.css\n- script.js\n\n请稍等片刻,代码生成完成后会在右侧预览区域显示。`;
        
        const aiMessageResponse = await client.entities.chat_messages.create({
          data: {
            project_id: projectId,
            role: "assistant",
            content: aiContent,
            created_at: new Date().toISOString()
          }
        });

        if (aiMessageResponse.data) {
          setMessages(prev => [...prev, aiMessageResponse.data]);
        }
        setIsLoading(false);
      }, 2000);
    } catch (error: any) {
      console.error('Failed to send message:', error);
      toast.error("发送消息失败,请重试");
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!user) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <div className="text-slate-400 text-lg">请先登录以使用聊天功能</div>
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
    <div className="h-full flex flex-col">
      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-slate-400 py-8">
              <p>开始与AI对话,描述你想要创建的系统</p>
            </div>
          )}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "assistant" && (
                <Avatar className="h-8 w-8 mt-1">
                  <AvatarFallback className="bg-blue-600 text-white text-xs">AI</AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-800 text-slate-100"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                <span className="text-xs opacity-70 mt-2 block">
                  {new Date(message.created_at).toLocaleTimeString()}
                </span>
              </div>
              {message.role === "user" && (
                <Avatar className="h-8 w-8 mt-1">
                  <AvatarFallback className="bg-slate-700 text-white text-xs">我</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 justify-start">
              <Avatar className="h-8 w-8 mt-1">
                <AvatarFallback className="bg-blue-600 text-white text-xs">AI</AvatarFallback>
              </Avatar>
              <div className="bg-slate-800 rounded-lg p-3">
                <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-slate-800 p-4">
        <div className="flex gap-2">
          <Textarea
            placeholder="描述你想要创建的系统..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="min-h-[60px] max-h-[120px] bg-slate-800 border-slate-700 text-white resize-none"
            disabled={isLoading}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-blue-600 hover:bg-blue-700 self-end"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
        <p className="text-xs text-slate-500 mt-2">按 Enter 发送,Shift + Enter 换行</p>
      </div>
    </div>
  );
}