import { io, Socket } from 'socket.io-client';

const WS_URL = import.meta.env.VITE_WS_URL || 'http://localhost:3000';

class WebSocketService {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  connect(userId: string, projectId: string) {
    if (this.socket?.connected) {
      return;
    }

    this.socket = io(WS_URL, {
      auth: {
        token: localStorage.getItem('auth_token'),
        userId,
        projectId,
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
    });

    this.setupEventListeners();
  }

  private setupEventListeners() {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      console.log('WebSocket connected');
      this.reconnectAttempts = 0;
    });

    this.socket.on('disconnect', () => {
      console.log('WebSocket disconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      this.reconnectAttempts++;
      
      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        console.error('Max reconnection attempts reached');
        this.disconnect();
      }
    });
  }

  // User presence events
  onUserJoined(callback: (user: any) => void) {
    this.socket?.on('user:joined', callback);
  }

  onUserLeft(callback: (userId: string) => void) {
    this.socket?.on('user:left', callback);
  }

  onUserStatusChange(callback: (data: { userId: string; status: string }) => void) {
    this.socket?.on('user:status', callback);
  }

  // Chat events
  onMessageReceived(callback: (message: any) => void) {
    this.socket?.on('message:received', callback);
  }

  sendMessage(message: string) {
    this.socket?.emit('message:send', { message });
  }

  // Code generation events
  onCodeGenerated(callback: (data: any) => void) {
    this.socket?.on('code:generated', callback);
  }

  onCodeUpdated(callback: (data: any) => void) {
    this.socket?.on('code:updated', callback);
  }

  // Collaboration events
  onDecisionRequest(callback: (data: any) => void) {
    this.socket?.on('decision:request', callback);
  }

  sendDecisionVote(decisionId: string, vote: 'approve' | 'reject') {
    this.socket?.emit('decision:vote', { decisionId, vote });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export const websocketService = new WebSocketService();