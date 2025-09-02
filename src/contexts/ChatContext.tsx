import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  delivered: boolean;
}

interface Chat {
  id: string;
  participants: string[];
  messages: Message[];
  lastMessage?: Message;
  unreadCount: number;
}

interface ChatContextType {
  chats: Chat[];
  activeChats: string[];
  sendMessage: (receiverId: string, content: string, senderId: string) => void;
  openChat: (userId: string) => void;
  closeChat: (userId: string) => void;
  markAsRead: (chatId: string) => void;
  getChatWithUser: (userId: string, currentUserId: string) => Chat | undefined;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

interface ChatProviderProps {
  children: ReactNode;
}

export function ChatProvider({ children }: ChatProviderProps) {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChats, setActiveChats] = useState<string[]>([]);

  const getChatWithUser = (userId: string, currentUserId: string): Chat | undefined => {
    return chats.find(chat => 
      chat.participants.includes(userId) && chat.participants.includes(currentUserId)
    );
  };

  const sendMessage = (receiverId: string, content: string, senderId: string) => {
    const chatId = [senderId, receiverId].sort().join('-');
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId,
      receiverId,
      content,
      timestamp: new Date(),
      delivered: true
    };

    setChats(prev => {
      const existingChatIndex = prev.findIndex(chat => chat.id === chatId);
      
      if (existingChatIndex >= 0) {
        const updatedChats = [...prev];
        updatedChats[existingChatIndex] = {
          ...updatedChats[existingChatIndex],
          messages: [...updatedChats[existingChatIndex].messages, newMessage],
          lastMessage: newMessage,
          unreadCount: updatedChats[existingChatIndex].unreadCount + (senderId !== receiverId ? 1 : 0)
        };
        return updatedChats;
      } else {
        const newChat: Chat = {
          id: chatId,
          participants: [senderId, receiverId],
          messages: [newMessage],
          lastMessage: newMessage,
          unreadCount: senderId !== receiverId ? 1 : 0
        };
        return [...prev, newChat];
      }
    });

    // Simulate receiving messages
    if (senderId !== receiverId) {
      setTimeout(() => {
        const responses = [
          "Hey! Are you still in the coffee shop?",
          "Perfect! I'll be there in 5 minutes",
          "Yes, just finishing up some work",
          "Great to see you online!",
          "How's your day going?",
          "Thanks for the message!"
        ];
        
        const response = responses[Math.floor(Math.random() * responses.length)];
        sendMessage(senderId, response, receiverId);
      }, 1000 + Math.random() * 3000);
    }
  };

  const openChat = (userId: string) => {
    if (!activeChats.includes(userId)) {
      setActiveChats(prev => [...prev, userId]);
    }
  };

  const closeChat = (userId: string) => {
    setActiveChats(prev => prev.filter(id => id !== userId));
  };

  const markAsRead = (chatId: string) => {
    setChats(prev => prev.map(chat => 
      chat.id === chatId ? { ...chat, unreadCount: 0 } : chat
    ));
  };

  return (
    <ChatContext.Provider value={{
      chats,
      activeChats,
      sendMessage,
      openChat,
      closeChat,
      markAsRead,
      getChatWithUser
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}