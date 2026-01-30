import { create } from 'zustand';

interface OnlineUser {
  id: string;
  name: string;
  status: 'online' | 'idle' | 'offline';
  lastActive: Date;
}

interface CollaborationState {
  onlineUsers: OnlineUser[];
  addOnlineUser: (user: OnlineUser) => void;
  removeOnlineUser: (userId: string) => void;
  updateUserStatus: (userId: string, status: OnlineUser['status']) => void;
}

export const useCollaborationStore = create<CollaborationState>((set) => ({
  onlineUsers: [],
  addOnlineUser: (user) =>
    set((state) => ({ onlineUsers: [...state.onlineUsers, user] })),
  removeOnlineUser: (userId) =>
    set((state) => ({
      onlineUsers: state.onlineUsers.filter((u) => u.id !== userId),
    })),
  updateUserStatus: (userId, status) =>
    set((state) => ({
      onlineUsers: state.onlineUsers.map((u) =>
        u.id === userId ? { ...u, status, lastActive: new Date() } : u
      ),
    })),
}));