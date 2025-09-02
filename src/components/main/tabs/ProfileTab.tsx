import React from 'react';
import { User, Smartphone, Activity, MessageSquare, Users, Clock } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

export function ProfileTab() {
  const { user } = useAuth();

  if (!user) return null;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-400 bg-green-400/20';
      case 'offline': return 'text-red-400 bg-red-400/20';
      case 'dnd': return 'text-gray-400 bg-gray-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-white">Profile</h2>
        <p className="text-gray-400 text-sm">Manage your ProxiChat profile and preferences</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Profile Information */}
        <div className="bg-gray-800/50 rounded-xl p-4">
          <h3 className="text-white font-medium mb-4 flex items-center">
            <User className="h-5 w-5 mr-2" />
            Profile Information
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-gray-300" />
              </div>
              <div>
                <h4 className="text-white font-medium text-lg">{user.username}</h4>
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getStatusColor(user.status)}`}>
                  <div className="w-2 h-2 rounded-full bg-current mr-1"></div>
                  {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Account Details */}
        <div className="bg-gray-800/50 rounded-xl p-4">
          <h3 className="text-white font-medium mb-4">Account Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">User ID</span>
              <span className="text-white font-mono text-sm">{user.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Account Type</span>
              <span className="text-white">Premium User</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Member Since</span>
              <span className="text-white">{formatDate(user.joinedAt)}</span>
            </div>
          </div>
        </div>

        {/* Device & Connection */}
        <div className="bg-gray-800/50 rounded-xl p-4">
          <h3 className="text-white font-medium mb-4 flex items-center">
            <Smartphone className="h-5 w-5 mr-2" />
            Device & Connection
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-400">Bluetooth</span>
              </div>
              <span className="text-green-400">Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-400">Battery</span>
              </div>
              <span className="text-white">85%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-gray-400">Network</span>
              </div>
              <span className="text-white">Local Only</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Device</span>
              <span className="text-white">{user.device}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Last Sync</span>
              <span className="text-white">2 min ago</span>
            </div>
          </div>
        </div>

        {/* Activity Overview */}
        <div className="bg-gray-800/50 rounded-xl p-4">
          <h3 className="text-white font-medium mb-4 flex items-center">
            <Activity className="h-5 w-5 mr-2" />
            Activity Overview
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                <MessageSquare className="h-6 w-6 text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-white">127</div>
              <div className="text-gray-400 text-xs">Messages</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-600/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Users className="h-6 w-6 text-green-400" />
              </div>
              <div className="text-2xl font-bold text-white">8</div>
              <div className="text-gray-400 text-xs">Connections</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Clock className="h-6 w-6 text-purple-400" />
              </div>
              <div className="text-2xl font-bold text-white">24h</div>
              <div className="text-gray-400 text-xs">Online Time</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}