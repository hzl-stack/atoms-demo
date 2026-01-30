import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Search, Folder, Users, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createClient } from '@metagptx/web-sdk';
import { toast } from "sonner";

const client = createClient();

interface Project {
  id: number;
  name: string;
  description: string;
  members: number;
  created_at: string;
  updated_at: string;
}

export default function ProjectsPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", description: "" });
  const [projects, setProjects] = useState<Project[]>([]);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userResponse = await client.auth.me();
        setUser(userResponse.data);
        await loadProjects();
      } catch (error) {
        console.error('Auth check failed:', error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await client.entities.projects.query({
        query: {},
        sort: '-updated_at',
        limit: 100
      });
      
      if (response.data?.items) {
        setProjects(response.data.items);
      }
    } catch (error) {
      console.error('Failed to load projects:', error);
      toast.error("加载项目失败");
    }
  };

  const handleCreateProject = async () => {
    if (!newProject.name.trim()) {
      toast.error("请输入项目名称");
      return;
    }

    try {
      const response = await client.entities.projects.create({
        data: {
          name: newProject.name,
          description: newProject.description,
          members: 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      });

      if (response.data) {
        setProjects([response.data, ...projects]);
        setNewProject({ name: "", description: "" });
        setIsCreateDialogOpen(false);
        toast.success("项目创建成功");
        navigate('/chat');
      }
    } catch (error) {
      console.error('Failed to create project:', error);
      toast.error("创建项目失败");
    }
  };

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (project.description && project.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="text-slate-400">加载中...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">需要登录</h2>
          <p className="text-slate-400">请先登录以查看和管理项目</p>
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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <img 
              src="https://mgx-backend-cdn.metadl.com/generate/images/940135/2026-01-30/a8d187e2-b4aa-4760-b9a5-b71373339180.png" 
              alt="Logo" 
              className="h-10 w-10 rounded-lg"
            />
            <span className="text-2xl font-bold text-white">CodeGen AI</span>
          </div>
          <nav className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/')} className="text-slate-300 hover:text-white">
              首页
            </Button>
            <Button variant="ghost" onClick={() => navigate('/team')} className="text-slate-300 hover:text-white">
              团队
            </Button>
            <Button 
              variant="ghost" 
              onClick={async () => {
                await client.auth.logout();
                navigate('/');
              }}
              className="text-slate-300 hover:text-white"
            >
              退出登录
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">我的项目</h1>
            <p className="text-slate-400">管理和查看你的所有AI生成项目</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                新建项目
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-900 border-slate-800">
              <DialogHeader>
                <DialogTitle className="text-white">创建新项目</DialogTitle>
                <DialogDescription className="text-slate-400">
                  输入项目名称和描述,开始你的AI代码生成之旅
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-300">项目名称</Label>
                  <Input
                    id="name"
                    placeholder="例如:电商平台"
                    value={newProject.name}
                    onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-slate-300">项目描述</Label>
                  <Textarea
                    id="description"
                    placeholder="简要描述你的项目..."
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    className="bg-slate-800 border-slate-700 text-white min-h-[100px]"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)} className="border-slate-700 text-slate-300">
                  取消
                </Button>
                <Button onClick={handleCreateProject} className="bg-blue-600 hover:bg-blue-700">
                  创建项目
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input
              placeholder="搜索项目..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-900 border-slate-800 text-white"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card 
              key={project.id}
              className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all cursor-pointer hover:shadow-lg hover:shadow-blue-500/10"
              onClick={() => navigate('/chat')}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="p-3 bg-blue-500/10 rounded-lg">
                    <Folder className="h-6 w-6 text-blue-500" />
                  </div>
                </div>
                <CardTitle className="text-white mt-4">{project.name}</CardTitle>
                <CardDescription className="text-slate-400 line-clamp-2">
                  {project.description || "暂无描述"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{project.members} 成员</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(project.updated_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <Folder className="h-16 w-16 text-slate-700 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-400 mb-2">
              {projects.length === 0 ? "还没有项目" : "没有找到项目"}
            </h3>
            <p className="text-slate-500">
              {projects.length === 0 ? "创建你的第一个项目开始使用" : "尝试调整搜索条件"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}