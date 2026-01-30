import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Users, Circle } from "lucide-react";

interface OnlineUser {
  id: string;
  name: string;
  status: "online" | "idle";
  color: string;
}

export default function CollaborationBar() {
  // Mock online users
  const onlineUsers: OnlineUser[] = [
    { id: "1", name: "张三", status: "online", color: "bg-blue-600" },
    { id: "2", name: "李四", status: "online", color: "bg-green-600" },
    { id: "3", name: "王五", status: "idle", color: "bg-purple-600" }
  ];

  return (
    <div className="flex items-center gap-3">
      {/* Online Status Badge */}
      <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
        <Circle className="h-2 w-2 mr-1 fill-current" />
        {onlineUsers.filter(u => u.status === "online").length} 人在线
      </Badge>

      {/* Online Users Avatars */}
      <div className="flex -space-x-2">
        {onlineUsers.slice(0, 3).map((user) => (
          <Avatar key={user.id} className="h-8 w-8 border-2 border-slate-900">
            <AvatarFallback className={`${user.color} text-white text-xs`}>
              {user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
        ))}
        {onlineUsers.length > 3 && (
          <Avatar className="h-8 w-8 border-2 border-slate-900">
            <AvatarFallback className="bg-slate-700 text-white text-xs">
              +{onlineUsers.length - 3}
            </AvatarFallback>
          </Avatar>
        )}
      </div>

      {/* Members Popover */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="border-slate-700 text-slate-300 hover:bg-slate-800">
            <Users className="h-4 w-4 mr-2" />
            成员
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 bg-slate-900 border-slate-800">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-white mb-2">在线成员</h4>
              <div className="space-y-2">
                {onlineUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-800">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className={`${user.color} text-white text-xs`}>
                          {user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-slate-300">{user.name}</span>
                    </div>
                    <div className={`h-2 w-2 rounded-full ${
                      user.status === "online" ? "bg-green-500" : "bg-yellow-500"
                    }`} />
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-2 border-t border-slate-800">
              <Button variant="outline" className="w-full border-slate-700 text-slate-300 hover:bg-slate-800">
                邀请更多成员
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}