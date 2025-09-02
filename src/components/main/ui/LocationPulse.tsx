import React from 'react';
import { MapPin } from 'lucide-react';

export function LocationPulse() {
  return (
    <div className="relative">
      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center relative z-10">
        <MapPin className="h-4 w-4 text-white" />
      </div>
      
      {/* Pulse animations */}
      <div className="absolute inset-0 w-8 h-8 bg-green-500 rounded-full animate-pulse opacity-60"></div>
      <div className="absolute inset-0 w-8 h-8 bg-green-400 rounded-full animate-ping opacity-40"></div>
      <div className="absolute -inset-1 w-10 h-10 bg-green-300 rounded-full animate-pulse opacity-20 animation-delay-1000"></div>
    </div>
  );
}