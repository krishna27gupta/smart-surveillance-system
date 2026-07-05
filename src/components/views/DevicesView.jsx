import React, { useState } from 'react';
import { useSimulation } from '../../context/SimulationContext';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DevicesView = () => {
  const { deviceList, toggleDevice, addDevice, removeDevice } = useSimulation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newDeviceName, setNewDeviceName] = useState('');
  const [newDeviceType, setNewDeviceType] = useState('camera');

  const handleAddDevice = (e) => {
    e.preventDefault();
    if (!newDeviceName.trim()) return;

    let iconName = 'Video';
    let typeDesc = 'Video Surveillance';
    if (newDeviceType === 'sensor') {
      iconName = 'Wifi';
      typeDesc = 'PIR Sensor';
    } else if (newDeviceType === 'alarm') {
      iconName = 'BellRing';
      typeDesc = 'Audible Alarm';
    } else if (newDeviceType === 'drone') {
      iconName = 'Plane';
      typeDesc = 'Automated Patrol Drone';
    }

    addDevice({
      id: `dev-${Date.now()}`,
      name: newDeviceName,
      type: typeDesc,
      iconName,
      battery: '100%',
      signal: 'Strong',
      firmware: 'v1.0.0',
      active: true,
      category: newDeviceType === 'drone' ? 'camera' : newDeviceType
    });

    setNewDeviceName('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Device Management</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          + Add New Device
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {deviceList.map((device) => {
            const Icon = Icons[device.iconName] || Icons.Box;

            return (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={device.id} 
                className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-xl relative overflow-hidden group"
              >
                {/* Status Indicator Glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl opacity-20 -mr-10 -mt-10 pointer-events-none transition-colors duration-500 ${device.active ? 'bg-emerald-500' : 'bg-red-500'}`}></div>

                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors duration-300 ${device.active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <button
                    onClick={() => toggleDevice(device.id)}
                    className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none ${
                      device.active ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-slate-600'
                    }`}
                  >
                    <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${device.active ? 'translate-x-7' : 'translate-x-1'}`} />
                  </button>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-100 mb-1">{device.name}</h3>
                  <p className="text-slate-400 text-sm font-medium mb-6">{device.type}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                      <Icons.Battery className="w-4 h-4" />
                      <span className="text-xs font-semibold">POWER</span>
                    </div>
                    <span className="text-sm font-bold text-slate-200">{device.battery}</span>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                      <Icons.Signal className="w-4 h-4" />
                      <span className="text-xs font-semibold">SIGNAL</span>
                    </div>
                    <span className="text-sm font-bold text-slate-200">{device.signal}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Icons.ShieldCheck className="w-4 h-4" />
                    <span>Firmware {device.firmware}</span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => removeDevice(device.id)}
                      className="text-red-400 hover:bg-red-500/20 transition-colors p-2 rounded-md bg-slate-800"
                      title="Remove Device"
                    >
                      <Icons.Trash2 className="w-4 h-4" />
                    </button>
                    <button className="text-slate-400 hover:text-white transition-colors p-2 rounded-md hover:bg-slate-700">
                      <Icons.Settings2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Add Device Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-slate-800 rounded-2xl border border-slate-700 p-6 w-full max-w-md shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Add New Device</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                  <Icons.X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleAddDevice} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Device Name</label>
                  <input 
                    type="text" 
                    value={newDeviceName}
                    onChange={(e) => setNewDeviceName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                    placeholder="e.g., Back Door Camera"
                    autoFocus
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Device Type</label>
                  <select 
                    value={newDeviceType}
                    onChange={(e) => setNewDeviceType(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="camera">Security Camera</option>
                    <option value="sensor">Motion Sensor</option>
                    <option value="alarm">Siren Alarm</option>
                    <option value="drone">Patrol Drone</option>
                  </select>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={!newDeviceName.trim()}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-2 rounded-lg font-medium transition-colors"
                  >
                    Add Device
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DevicesView;
