import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const DeviceControls = () => {
  const { deviceList, toggleDevice, networkStatus } = useSimulation();
  const isNetworkDown = networkStatus === 'Disconnected';

  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl relative">
      <div className="flex items-center justify-between mb-6 sticky top-0 bg-slate-800 z-10 pb-2 border-b border-slate-700">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Icons.Server className="w-5 h-5 text-blue-500" />
          Network Devices
        </h3>
        <span className="text-xs font-medium bg-slate-700 text-slate-300 px-2 py-1 rounded">
          {deviceList.length} Connected
        </span>
      </div>
      
      <div className="max-h-[220px] overflow-y-auto custom-scrollbar pr-2 space-y-3">
        {deviceList.map((device, idx) => {
          const Icon = Icons[device.iconName] || Icons.Box;
          const isOffline = isNetworkDown || !device.active;
          
          return (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={device.id} 
              className={`p-4 rounded-xl border transition-all ${
                isOffline 
                  ? 'bg-slate-900/50 border-slate-700/50 opacity-70' 
                  : 'bg-slate-800 border-slate-600 hover:border-emerald-500/50 shadow-lg'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    isOffline ? 'bg-slate-800 text-slate-500' : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-200">{device.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`w-2 h-2 rounded-full ${isOffline ? 'bg-red-500' : 'bg-emerald-500 animate-pulse'}`}></div>
                      <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">
                        {isNetworkDown ? 'NO SIGNAL' : (device.active ? 'ONLINE' : 'STANDBY')}
                      </span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => toggleDevice(device.id)}
                  disabled={isNetworkDown}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus:outline-none disabled:cursor-not-allowed ${
                    device.active && !isNetworkDown ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-slate-600'
                  }`}
                >
                  <span className="sr-only">Toggle {device.name}</span>
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                      device.active && !isNetworkDown ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Hardware Stats Bar */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-700/50 text-xs text-slate-500">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5" title="Power Level">
                    <Icons.Battery className="w-4 h-4" /> {device.battery || '98%'}
                  </span>
                  <span className="flex items-center gap-1.5" title="Signal Strength">
                    <Icons.Wifi className="w-4 h-4" /> {isNetworkDown ? '0%' : '100%'}
                  </span>
                </div>
                <span className="font-mono">{device.id.split('-')[1].toUpperCase()}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default DeviceControls;
