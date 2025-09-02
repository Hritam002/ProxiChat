import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

interface NearbyDevice {
  id: string;
  username: string;
  device: string;
  distance: string;
  signal: 'strong' | 'medium' | 'weak';
  lastSeen: Date;
  connected: boolean;
}

interface DeviceContextType {
  nearbyDevices: NearbyDevice[];
  isScanning: boolean;
  startScan: () => void;
  stopScan: () => void;
  connectToDevice: (deviceId: string) => void;
  disconnectFromDevice: (deviceId: string) => void;
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined);

interface DeviceProviderProps {
  children: ReactNode;
}

export function DeviceProvider({ children }: DeviceProviderProps) {
  const { users, user } = useAuth();
  const [nearbyDevices, setNearbyDevices] = useState<NearbyDevice[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const mockDevices: NearbyDevice[] = [
    {
      id: '2',
      username: 'sarah_mobile',
      device: 'iPhone 15',
      distance: '2.5m',
      signal: 'strong',
      lastSeen: new Date(),
      connected: false
    },
    {
      id: '3',
      username: 'mike_laptop',
      device: 'MacBook Pro',
      distance: '5.1m',
      signal: 'medium',
      lastSeen: new Date(Date.now() - 300000),
      connected: false
    },
    {
      id: '4',
      username: 'emma_tablet',
      device: 'Galaxy Tab',
      distance: '15.3m',
      signal: 'weak',
      lastSeen: new Date(Date.now() - 600000),
      connected: true
    }
  ];

  useEffect(() => {
    if (user) {
      setNearbyDevices(mockDevices);
      
      const interval = setInterval(() => {
        if (!isScanning) {
          setNearbyDevices(prev => prev.map(device => ({
            ...device,
            distance: `${(Math.random() * 20 + 1).toFixed(1)}m`,
            signal: Math.random() > 0.5 ? 'strong' : Math.random() > 0.3 ? 'medium' : 'weak',
            lastSeen: new Date()
          })));
        }
      }, 6000);

      return () => clearInterval(interval);
    }
  }, [user, isScanning]);

  const startScan = () => {
    setIsScanning(true);
    
    setTimeout(() => {
      const randomizedDevices = mockDevices.map(device => ({
        ...device,
        distance: `${(Math.random() * 25 + 1).toFixed(1)}m`,
        signal: Math.random() > 0.6 ? 'strong' : Math.random() > 0.3 ? 'medium' : 'weak' as const,
        lastSeen: new Date()
      }));
      
      setNearbyDevices(randomizedDevices);
      setIsScanning(false);
    }, 3000);
  };

  const stopScan = () => {
    setIsScanning(false);
  };

  const connectToDevice = (deviceId: string) => {
    setNearbyDevices(prev => prev.map(device => 
      device.id === deviceId ? { ...device, connected: true } : device
    ));
  };

  const disconnectFromDevice = (deviceId: string) => {
    setNearbyDevices(prev => prev.map(device => 
      device.id === deviceId ? { ...device, connected: false } : device
    ));
  };

  return (
    <DeviceContext.Provider value={{
      nearbyDevices,
      isScanning,
      startScan,
      stopScan,
      connectToDevice,
      disconnectFromDevice
    }}>
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevices() {
  const context = useContext(DeviceContext);
  if (context === undefined) {
    throw new Error('useDevices must be used within a DeviceProvider');
  }
  return context;
}