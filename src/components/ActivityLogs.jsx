import React, { useState } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { Activity, Camera, Radio, ShieldAlert, CheckCircle, Database, Download } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

const ActivityLogs = () => {
  const { logs, networkStatus } = useSimulation();
  const [filter, setFilter] = useState('all');

  const filteredLogs = logs.filter(log => {
    if (filter === 'alerts' && (log.type === 'error' || log.type === 'warning')) return true;
    if (filter === 'system' && (log.type === 'info' || log.type === 'success')) return true;
    if (filter === 'all') return true;
    return false;
  });

  const getStepIcon = (step) => {
    switch (step) {
      case 'Detection': return <Activity className="w-4 h-4 text-yellow-500" />;
      case 'Action': return <Camera className="w-4 h-4 text-blue-500" />;
      case 'Transmission': return <Radio className="w-4 h-4 text-orange-500" />;
      case 'Response': return <ShieldAlert className="w-4 h-4 text-red-500" />;
      case 'System Error': return <ShieldAlert className="w-4 h-4 text-red-500" />;
      case 'System Info':
      default: return <CheckCircle className="w-4 h-4 text-emerald-500" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'error': return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'warning': return 'bg-orange-500/10 text-orange-400 border-orange-500/30';
      case 'success': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'info':
      default: return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-xl h-full flex flex-col overflow-hidden relative">
      {/* Header Section */}
      <div className="p-6 border-b border-slate-700 bg-slate-800/80 backdrop-blur-md z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Database className="w-5 h-5 text-purple-500" />
          <h3 className="text-lg font-semibold text-white">System Event Trace</h3>
        </div>
        
        <div className="flex items-center gap-3">
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded-lg px-2 py-1 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All Events</option>
            <option value="alerts">Critical Alerts</option>
            <option value="system">System Info</option>
          </select>
          <button className="flex items-center gap-1 bg-slate-700 hover:bg-slate-600 text-slate-300 px-2 py-1 rounded-lg text-xs transition-colors border border-slate-600">
            <Download className="w-3 h-3" /> Export
          </button>
        </div>
      </div>
      
      {/* Timeline Section */}
      <div className="flex-1 overflow-y-auto p-6 pr-4 custom-scrollbar relative bg-[#0b1121] inset-shadow">
        {/* Animated glowing vertical line */}
        <div className="absolute left-[35px] top-6 bottom-6 w-0.5 bg-slate-700/50 rounded-full">
          {networkStatus === 'Connected' && (
            <motion.div 
              className="absolute top-0 w-full h-1/4 bg-gradient-to-b from-transparent via-emerald-500 to-transparent shadow-[0_0_10px_rgba(16,185,129,0.8)]"
              animate={{ top: ['-25%', '125%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </div>

        <div className="relative space-y-4">
          <AnimatePresence>
            {filteredLogs.length === 0 ? (
              <div className="text-center text-slate-500 py-12 flex flex-col items-center justify-center">
                <Database className="w-12 h-12 mb-3 opacity-20" />
                <p>No telemetry data available</p>
              </div>
            ) : (
              filteredLogs.map((log, index) => (
                <motion.div 
                  key={log.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative pl-12 group"
                >
                  {/* Interactive Timeline Dot */}
                  <div className="absolute left-[1px] top-2 bg-slate-900 p-1.5 rounded-full border border-slate-600 shadow-lg z-10 group-hover:scale-110 group-hover:border-emerald-500 transition-all">
                    {getStepIcon(log.step)}
                  </div>
                  
                  {/* Log Card */}
                  <div className={`p-4 rounded-xl border bg-slate-900/50 hover:bg-slate-800 transition-colors ${getTypeColor(log.type)}`}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded border ${getTypeColor(log.type)} bg-slate-950`}>
                          {log.step || 'System'}
                        </span>
                        <span className="text-sm font-semibold text-slate-200">{log.message}</span>
                      </div>
                      <span className="text-xs text-slate-500 font-mono bg-black/40 px-2 py-1 rounded">
                        {format(new Date(log.timestamp), 'HH:mm:ss.SSS')}
                      </span>
                    </div>

                    {/* Advanced Expandable Payload UI for realism */}
                    {(log.type === 'error' || log.type === 'warning') && (
                      <div className="mt-4 space-y-3">
                        {/* Data Metric Pills */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          <div className="bg-slate-950/80 p-2 rounded-lg border border-slate-800/80">
                            <span className="block text-[9px] text-slate-500 uppercase tracking-widest mb-0.5">Confidence</span>
                            <span className="text-emerald-400 font-mono text-xs font-bold">{(0.85 + (log.id % 14) / 100).toFixed(2)}</span>
                          </div>
                          <div className="bg-slate-950/80 p-2 rounded-lg border border-slate-800/80">
                            <span className="block text-[9px] text-slate-500 uppercase tracking-widest mb-0.5">Latency</span>
                            <span className="text-blue-400 font-mono text-xs font-bold">{80 + (log.id % 45)}ms</span>
                          </div>
                          <div className="bg-slate-950/80 p-2 rounded-lg border border-slate-800/80">
                            <span className="block text-[9px] text-slate-500 uppercase tracking-widest mb-0.5">Source Node</span>
                            <span className="text-orange-400 font-mono text-[10px] font-bold truncate">
                              {log.step === 'Detection' ? 'CAM_NODE_01' : 'CORE_GATEWAY'}
                            </span>
                          </div>
                          <div className="bg-slate-950/80 p-2 rounded-lg border border-slate-800/80">
                            <span className="block text-[9px] text-slate-500 uppercase tracking-widest mb-0.5">Protocol</span>
                            <span className="text-purple-400 font-mono text-xs font-bold">MQTT v5</span>
                          </div>
                        </div>

                        {/* Beautiful Terminal JSON Block */}
                        <div className="bg-[#0d1117] rounded-lg p-4 border border-slate-700/50 overflow-x-auto text-xs font-mono relative group shadow-inner">
                          <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="bg-slate-800 text-slate-400 text-[9px] px-2 py-1 rounded cursor-pointer hover:text-white">COPY</span>
                          </div>
                          <div className="text-slate-400 mb-1 border-b border-slate-800 pb-1 w-full inline-block">
                            // Event Payload Telemetry
                          </div>
                          <div className="text-slate-300">
                            <span className="text-[#ff7b72]">const</span> <span className="text-[#79c0ff]">telemetry</span> <span className="text-[#ff7b72]">=</span> {'{'}
                            <br/>&nbsp;&nbsp;<span className="text-[#a5d6ff]">eventId</span><span className="text-[#ff7b72]">:</span> <span className="text-[#a5d6ff]">"{log.id}"</span>,
                            <br/>&nbsp;&nbsp;<span className="text-[#a5d6ff]">timestamp</span><span className="text-[#ff7b72]">:</span> <span className="text-[#a5d6ff]">"{new Date(log.timestamp).toISOString()}"</span>,
                            <br/>&nbsp;&nbsp;<span className="text-[#a5d6ff]">status</span><span className="text-[#ff7b72]">:</span> <span className="text-[#a5d6ff]">"VERIFIED_THREAT"</span>,
                            <br/>&nbsp;&nbsp;<span className="text-[#a5d6ff]">signature</span><span className="text-[#ff7b72]">:</span> <span className="text-[#a5d6ff]">"0x8f2a...{log.id.toString().slice(-4)}"</span>
                            <br/>{'}'}<span className="text-[#ff7b72]">;</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogs;
