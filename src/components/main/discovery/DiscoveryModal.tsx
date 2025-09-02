import React, { useState, useEffect } from 'react';
import { X, Bluetooth, RefreshCw, Smartphone, Laptop, Tablet } from 'lucide-react';
import { useDevices } from '../../../contexts/DeviceContext';
import { useChat } from '../../../contexts/ChatContext';

interface DiscoveryModalProps {
  onClose: () => void;
}

export function DiscoveryModal({ onClose }: DiscoveryModalProps) {
  const [progress, setProgress] = useState(0);
  const { nearbyDevices, isScanning, startScan, connectToDevice } = useDevices();
  const { openChat } = useChat();

  useEffect(() => {
    startScan();
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 0;
        return prev + 2;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [startScan]);

  const getDeviceIcon = (device: string) => {
    if (device.includes('iPhone') || device.includes('Android')) {
      return <Smartphone className="h-5 w-5" />;
    }
    if (device.includes('MacBook') || device.includes('Laptop')) {
      return <Laptop className="h-5 w-5" />;
    }
    if (device.includes('Tab') || device.includes('iPad')) {
      return <Tablet className="h-5 w-5" />;
    }
    return <Bluetooth className="h-5 w-5" />;
  };

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case 'strong': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'weak': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const handleConnect = (device: any) => {
    connectToDevice(device.id);
    openChat(device.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-2xl w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div>
            <h2 className="text-xl font-semibold text-white flex items-center">
              <Bluetooth className="h-6 w-6 mr-2 text-blue-400" />
              Discover Nearby Devices
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Scanning for Bluetooth devices in your area. Make sure other devices are discoverable.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scanning Status */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <span className="text-white font-medium">
              {isScanning ? 'Scanning...' : 'Scan Complete'}
            </span>
            <span className="text-gray-400">{Math.round(progress)}%</span>
          </div>
          
          <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <div className={`w-2 h-2 rounded-full ${isScanning ? 'bg-blue-500 animate-pulse' : 'bg-green-500'}`}></div>
              <span>{isScanning ? 'Searching for devices...' : `${nearbyDevices.length} devices found`}</span>
            </div>
            
            <button
              onClick={startScan}
              disabled={isScanning}
              className="flex items-center space-x-2 px-3 py-1 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white rounded-lg transition-colors"
            >
              <RefreshCw className={`h-4 w-4 ${isScanning ? 'animate-spin' : ''}`} />
              <span>Rescan</span>
            </button>
          </div>
        </div>

        {/* Discovered Devices */}
        <div className="p-6 max-h-96 overflow-y-auto">
          <h3 className="text-white font-medium mb-4">
            Discovered Devices ({nearbyDevices.length})
          </h3>
          
          <div className="space-y-3">
            {nearbyDevices.map((device) => (
              <div
                key={device.id}
                className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl border border-gray-600/30 hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="text-blue-400">
                    {getDeviceIcon(device.device)}
                  </div>
                  
                  <div>
                    <h4 className="text-white font-medium">{device.username}</h4>
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="text-gray-400">{device.device}</span>
                      <span className="text-gray-500">•</span>
                      <span className={getSignalColor(device.signal)}>
                        {device.distance} away
                      </span>
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-400">
                        {device.signal === 'strong' ? 'Strong signal' :
                         device.signal === 'medium' ? 'Moderate signal' : 'Weak signal'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {device.connected ? (
                    <span className="px-3 py-1 bg-green-900/30 border border-green-600/30 text-green-400 rounded-lg text-sm">
                      Connected
                    </span>
                  ) : (
                    <button
                      onClick={() => handleConnect(device)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
                    >
                      Connect
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-700 bg-gray-900/50">
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-400">
              💡 Tip: Devices must be within 30 meters and have Bluetooth enabled.<br />
              Some devices may not be discoverable for privacy reasons.
            </div>
            <div className="flex space-x-2">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}