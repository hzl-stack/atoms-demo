import apiClient from './api';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  projectId: string;
  message: string;
  context?: ChatMessage[];
}

export interface ChatResponse {
  message: string;
  code?: {
    language: string;
    content: string;
  };
  files?: Array<{
    path: string;
    content: string;
  }>;
}

export const chatService = {
  // Send message to AI
  sendMessage: async (request: ChatRequest): Promise<ChatResponse> => {
    const response = await apiClient.post('/chat/message', request);
    return response.data;
  },

  // Get chat history
  getChatHistory: async (projectId: string): Promise<ChatMessage[]> => {
    const response = await apiClient.get(`/chat/history/${projectId}`);
    return response.data;
  },

  // Clear chat history
  clearChatHistory: async (projectId: string): Promise<void> => {
    await apiClient.delete(`/chat/history/${projectId}`);
  },
};