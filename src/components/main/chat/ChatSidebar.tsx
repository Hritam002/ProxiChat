import React from 'react';
import { MessageSquare, User } from 'lucide-react';
import { useChat } from '../../../contexts/ChatContext';
import { useAuth } from '../../../contexts/AuthContext';

interface ChatSidebarProps {
  onSelectChat: (userId: string) => void;
  selectedUserId?: string;
}

export function ChatSidebar({ onSelectChat, selectedUserId }: ChatSidebarProps) {
  const { chats } = useChat();
  const { user, users } = useAuth();

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const getOtherParticipant = (participants: string[]) => {
    return participants.find(p => p !== user?.id) || '';
  };

  const getOtherUser = (userId: string) => {
    return users.find(u => u.id === userId);
  };

  return (
    <div className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col h-full">
      <div className="p-4 border-b border-gray-700">
        <h3 className="text-white font-medium flex items-center">
          <MessageSquare className="h-5 w-5 mr-2" />
          Chat History
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No chats yet</p>
          </div>
        ) : (
          chats.map((chat) => {
            const otherUserId = getOtherParticipant(chat.participants);
            const otherUser = getOtherUser(otherUserId);
            const isSelected = selectedUserId === otherUserId;

            return (
              <div
                key={chat.id}
                onClick={() => onSelectChat(otherUserId)}
                className={`p-4 border-b border-gray-700 hover:bg-gray-700/50 cursor-pointer transition-colors ${
                  isSelected ? 'bg-gray-700/70' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-gray-300" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-white font-medium truncate">
                        {otherUser?.username || otherUserId}
                      </h4>
                      {chat.lastMessage && (
                        <span className="text-gray-400 text-xs">
                          {formatTime(chat.lastMessage.timestamp)}
                        </span>
                      )}
                    </div>
                    {chat.lastMessage && (
                      <p className="text-gray-400 text-sm truncate">
                        {chat.lastMessage.senderId === user?.id ? 'You: ' : ''}
                        {chat.lastMessage.content}
                      </p>
                    )}
                  </div>
                  
                  {chat.unreadCount > 0 && (
                    <div className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {chat.unreadCount}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}