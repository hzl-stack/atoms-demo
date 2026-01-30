import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Code2, Users, Zap, Shield, Globe, Sparkles } from "lucide-react";
import { createClient } from '@metagptx/web-sdk';

const client = createClient();

export default function HomePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userResponse = await client.auth.me();
        setUser(userResponse.data);
      } catch (error) {
        setUser(null);
      }
    };

    checkAuth();
  }, []);

  const features = [
    {
      icon: <Code2 className="h-8 w-8 text-blue-500" />,
      title: "自然语言转代码",
      description: "只需描述你的需求,AI即可生成完整可用的系统代码"
    },
    {
      icon: <Users className="h-8 w-8 text-green-500" />,
      title: "多人实时协作",
      description: "团队成员可同时参与项目,共同决策开发方向"
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-500" />,
      title: "实时预览",
      description: "代码生成即时预览,所见即所得的开发体验"
    },
    {
      icon: <Shield className="h-8 w-8 text-purple-500" />,
      title: "高可用架构",
      description: "微服务架构设计,保证系统稳定性和扩展性"
    },
    {
      icon: <Globe className="h-8 w-8 text-cyan-500" />,
      title: "全栈支持",
      description: "支持前后端完整开发,一站式解决方案"
    },
    {
      icon: <Sparkles className="h-8 w-8 text-pink-500" />,
      title: "智能优化",
      description: "AI自动优化代码性能和结构,提升代码质量"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://mgx-backend-cdn.metadl.com/generate/images/940135/2026-01-30/a8d187e2-b4aa-4760-b9a5-b71373339180.png" 
              alt="Logo" 
              className="h-10 w-10 rounded-lg"
            />
            <span className="text-2xl font-bold text-white">CodeGen AI</span>
          </div>
          <nav className="flex items-center gap-6">
            <Button variant="ghost" className="text-slate-300 hover:text-white">
              功能特性
            </Button>
            <Button variant="ghost" className="text-slate-300 hover:text-white">
              文档
            </Button>
            {user ? (
              <>
                <Button onClick={() => navigate('/projects')} variant="ghost" className="text-slate-300 hover:text-white">
                  我的项目
                </Button>
                <Button onClick={async () => {
                  await client.auth.logout();
                  setUser(null);
                }} variant="ghost" className="text-slate-300 hover:text-white">
                  退出登录
                </Button>
              </>
            ) : (
              <Button onClick={() => client.auth.toLogin()} className="bg-blue-600 hover:bg-blue-700">
                登录 / 注册
              </Button>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-24 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-4">
            🚀 新一代AI代码生成平台
          </div>
          <h1 className="text-6xl font-bold text-white leading-tight">
            用自然语言
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"> 创造代码</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            告别繁琐的编码过程,只需描述你的想法,AI即可为你生成完整、可用的系统。支持团队协作,实时预览,让开发变得简单高效。
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              onClick={() => user ? navigate('/chat') : client.auth.toLogin()}
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6"
            >
              立即开始
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 text-lg px-8 py-6"
            >
              查看演示
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-16 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
          <img 
            src="https://mgx-backend-cdn.metadl.com/generate/images/940135/2026-01-30/dc42a34b-1432-4712-b9eb-c44737ecbb97.png"
            alt="AI Code Generation"
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">强大的功能特性</h2>
          <p className="text-slate-400 text-lg">为现代开发团队打造的智能代码生成平台</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all hover:shadow-lg hover:shadow-blue-500/10">
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle className="text-white">{feature.title}</CardTitle>
                <CardDescription className="text-slate-400">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Collaboration Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-white">团队协作,共创未来</h2>
            <p className="text-slate-400 text-lg">
              支持多人实时在线协作,团队成员可以同时对AI提出需求,共同决策项目方向。智能的权限管理和投票机制,让团队协作更加高效。
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-300">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                实时在线状态显示
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                协作决策投票机制
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                灵活的权限管理
              </li>
            </ul>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-800">
            <img 
              src="https://mgx-backend-cdn.metadl.com/generate/images/940135/2026-01-30/e5623c1b-5c14-425a-835e-7b3c0c39623a.png"
              alt="Team Collaboration"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Real-time Preview Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden border border-slate-800 order-2 lg:order-1">
            <img 
              src="https://mgx-backend-cdn.metadl.com/generate/images/940135/2026-01-30/b0f38eb2-d675-4caa-ae18-57fab0102530.png"
              alt="Real-time Preview"
              className="w-full h-auto"
            />
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-4xl font-bold text-white">实时预览,即时反馈</h2>
            <p className="text-slate-400 text-lg">
              左侧聊天交互,右侧实时预览。代码生成的同时即可看到运行效果,支持全屏预览和刷新操作,真正做到所见即所得。
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-300">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                左右分栏设计,操作便捷
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                内嵌浏览器,完整预览
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                支持全屏和刷新操作
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-24">
        <Card className="bg-gradient-to-r from-blue-600 to-cyan-600 border-0">
          <CardContent className="py-16 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">准备好开始了吗?</h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              加入我们,体验AI驱动的代码生成平台,让开发变得更简单、更高效
            </p>
            <Button 
              size="lg"
              onClick={() => user ? navigate('/chat') : client.auth.toLogin()}
              className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-6"
            >
              免费开始使用
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <img 
                src="https://mgx-backend-cdn.metadl.com/generate/images/940135/2026-01-30/a8d187e2-b4aa-4760-b9a5-b71373339180.png" 
                alt="Logo" 
                className="h-8 w-8 rounded-lg"
              />
              <span className="text-slate-400">© 2026 CodeGen AI. All rights reserved.</span>
            </div>
            <div className="flex gap-6 text-slate-400">
              <a href="#" className="hover:text-white transition-colors">隐私政策</a>
              <a href="#" className="hover:text-white transition-colors">服务条款</a>
              <a href="#" className="hover:text-white transition-colors">联系我们</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}