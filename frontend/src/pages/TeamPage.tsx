import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { UserPlus, Mail, Shield, User, Crown } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member";
  status: "online" | "offline";
  joinedAt: string;
}

export default function TeamPage() {
  const navigate = useNavigate();
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");

  // Mock data
  const [members, setMembers] = useState<TeamMember[]>([
    {
      id: "1",
      name: "张三",
      email: "zhangsan@example.com",
      role: "admin",
      status: "online",
      joinedAt: "2026-01-15"
    },
    {
      id: "2",
      name: "李四",
      email: "lisi@example.com",
      role: "member",
      status: "online",
      joinedAt: "2026-01-20"
    },
    {
      id: "3",
      name: "王五",
      email: "wangwu@example.com",
      role: "member",
      status: "offline",
      joinedAt: "2026-01-25"
    }
  ]);

  const handleInvite = () => {
    if (inviteEmail.trim()) {
      // Here would be API call to send invitation
      console.log("Inviting:", inviteEmail);
      setInviteEmail("");
      setIsInviteDialogOpen(false);
    }
  };

  const getRoleIcon = (role: string) => {
    return role === "admin" ? <Crown className="h-4 w-4" /> : <User className="h-4 w-4" />;
  };

  const getRoleBadge = (role: string) => {
    return role === "admin" ? (
      <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">管理员</Badge>
    ) : (
      <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">成员</Badge>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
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
            <Button variant="ghost" onClick={() => navigate('/projects')} className="text-slate-300 hover:text-white">
              项目
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">团队管理</h1>
            <p className="text-slate-400">管理团队成员和权限设置</p>
          </div>
          <Dialog open={isInviteDialogOpen} onOpenChange={setIsInviteDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <UserPlus className="h-4 w-4 mr-2" />
                邀请成员
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-900 border-slate-800">
              <DialogHeader>
                <DialogTitle className="text-white">邀请团队成员</DialogTitle>
                <DialogDescription className="text-slate-400">
                  输入成员的邮箱地址，发送邀请链接
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">邮箱地址</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsInviteDialogOpen(false)} className="border-slate-700 text-slate-300">
                  取消
                </Button>
                <Button onClick={handleInvite} className="bg-blue-600 hover:bg-blue-700">
                  发送邀请
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Team Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-300 text-sm font-medium">总成员数</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{members.length}</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-300 text-sm font-medium">在线成员</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500">
                {members.filter(m => m.status === "online").length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-300 text-sm font-medium">管理员</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-500">
                {members.filter(m => m.role === "admin").length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Members List */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">团队成员</CardTitle>
            <CardDescription className="text-slate-400">
              查看和管理所有团队成员
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-blue-600 text-white">
                        {member.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-white">{member.name}</h3>
                        {getRoleBadge(member.role)}
                        <div className={`h-2 w-2 rounded-full ${member.status === "online" ? "bg-green-500" : "bg-slate-600"}`} />
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-400 mt-1">
                        <Mail className="h-3 w-3" />
                        <span>{member.email}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-400">加入于 {member.joinedAt}</span>
                    {member.role === "member" && (
                      <Button variant="outline" size="sm" className="border-slate-700 text-slate-300">
                        <Shield className="h-4 w-4 mr-1" />
                        设为管理员
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}