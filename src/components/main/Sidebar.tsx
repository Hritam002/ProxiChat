import React from 'react';
import { Bluetooth, MessageCircle, User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: 'chats' | 'profile' | 'settings') => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const { user, logout } = useAuth();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'offline': return 'bg-red-500';
      case 'dnd': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="w-16 bg-gray-900 border-r border-gray-700 flex flex-col items-center py-4">
      {/* App Logo & Name */}
      <div className="mb-8">
        <div className="bg-blue-600 p-2 rounded-lg mb-2">
          <Bluetooth className="h-6 w-6 text-white" />
        </div>
        <div className="text-xs text-gray-400 text-center font-medium">
          Proxi<br />Chat
        </div>
      </div>

      {/* User Profile */}
      <div className="mb-8">
        <div className="relative">
          <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center mb-2">
            <User className="h-6 w-6 text-gray-300" />
          </div>
          <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(user?.status || 'offline')} rounded-full border-2 border-gray-900`}></div>
        </div>
        <div className="text-xs text-gray-400 text-center truncate w-full">
          {user?.username}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex-1 space-y-4">
        <button
          onClick={() => onTabChange('chats')}
          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
            activeTab === 'chats'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-300'
          }`}
        >
          <MessageCircle className="h-6 w-6" />
        </button>

        <button
          onClick={() => onTabChange('profile')}
          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
            activeTab === 'profile'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-300'
          }`}
        >
          <User className="h-6 w-6" />
        </button>

        <button
          onClick={() => onTabChange('settings')}
          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
            activeTab === 'settings'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-300'
          }`}
        >
          <Settings className="h-6 w-6" />
        </button>
      </div>

      {/* Logout Button */}
      <button
        onClick={logout}
        className="w-12 h-12 rounded-xl bg-gray-800 text-gray-400 hover:bg-red-600 hover:text-white transition-all flex items-center justify-center mt-4"
        title="Logout"
      >
        <LogOut className="h-6 w-6" />
      </button>
    </div>
  );
}