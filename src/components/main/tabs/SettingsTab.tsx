import React from 'react';
import { User, Smartphone, Shield, Bell } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

export function SettingsTab() {
  const { user, updateStatus } = useAuth();

  if (!user) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'offline': return 'bg-red-500';
      case 'dnd': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-white">Settings</h2>
        <p className="text-gray-400 text-sm">Manage your account and app preferences</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Profile Settings */}
        <div className="bg-gray-800/50 rounded-xl p-4">
          <h3 className="text-white font-medium mb-4 flex items-center">
            <User className="h-5 w-5 mr-2" />
            Profile Information
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-gray-300" />
                </div>
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 ${getStatusColor(user.status)} rounded-full border-2 border-gray-800`}></div>
              </div>
              <div>
                <h4 className="text-white font-medium text-lg">{user.username}</h4>
                <p className="text-gray-400 text-sm">User ID: {user.id}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-gray-300 text-sm mb-2">Status</label>
                <div className="space-y-2">
                  {(['online', 'dnd', 'offline'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => updateStatus(status)}
                      className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                        user.status === status
                          ? 'bg-blue-600/20 border border-blue-500/30'
                          : 'bg-gray-700/30 hover:bg-gray-700/50'
                      }`}
                    >
                      <div className={`w-3 h-3 ${getStatusColor(status)} rounded-full`}></div>
                      <span className="text-white capitalize">
                        {status === 'dnd' ? 'Do Not Disturb' : status}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Device Information */}
        <div className="bg-gray-800/50 rounded-xl p-4">
          <h3 className="text-white font-medium mb-4 flex items-center">
            <Smartphone className="h-5 w-5 mr-2" />
            Device Information
          </h3>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Device</span>
              <span className="text-white">{user.device}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Logged in since</span>
              <span className="text-white">{formatDate(user.joinedAt)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Last seen</span>
              <span className="text-white">{formatDate(user.lastSeen)}</span>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="bg-gray-800/50 rounded-xl p-4">
          <h3 className="text-white font-medium mb-4 flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            Security Status
          </h3>
          
          <div className="flex items-center justify-between p-3 bg-green-900/20 border border-green-800/30 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-green-400">Secure Connection</span>
            </div>
            <span className="text-green-400 text-sm">Secure</span>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-gray-800/50 rounded-xl p-4">
          <h3 className="text-white font-medium mb-4 flex items-center">
            <Bell className="h-5 w-5 mr-2" />
            Notifications
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">New messages</span>
              <button className="bg-blue-600 w-12 h-6 rounded-full relative transition-colors">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Device discovery</span>
              <button className="bg-blue-600 w-12 h-6 rounded-full relative transition-colors">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}