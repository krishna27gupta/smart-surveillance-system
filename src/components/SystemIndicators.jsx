import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { Server, Cpu, Cloud, Database, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const SystemIndicators = () => {
  const { latency } = useSimulation();

  const nodes = [
    { id: 'device', label: 'IoT Devices', icon: Cpu, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    { id: 'gateway', label: 'Edge Gateway', icon: Server, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
    { id: 'cloud', label: 'AWS Cloud', icon: Cloud, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
    { id: 'dashboard', label: 'Dashboard', icon: Database, color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/30' },
  ];

  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">System Pipeline</h3>
        <div className="flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-xs text-slate-400 font-medium">PROTOCOL</span>
            <span className="text-sm font-bold text-blue-400">MQTT over TLS</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs text-slate-400 font-medium">LATENCY</span>
            <span className={`text-sm font-bold ${latency > 150 ? 'text-orange-400' : 'text-emerald-400'}`}>
              {latency} ms
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-8 relative">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <React.Fragment key={node.id}>
              <div className="flex flex-col items-center gap-3 relative z-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${node.bg} ${node.border} border-2 backdrop-blur-md relative`}>
                  <Icon className={`w-6 h-6 ${node.color}`} />
                  {/* Ping effect */}
                  <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full bg-current ${node.color} animate-ping opacity-75`}></span>
                  <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full bg-current ${node.color}`}></span>
                </div>
                <span className="text-sm font-medium text-slate-300">{node.label}</span>
              </div>
              
              {index < nodes.length - 1 && (
                <div className="flex-1 flex items-center justify-center relative">
                  {/* Animated line */}
                  <div className="h-1 w-full bg-slate-700 rounded-full mx-4 overflow-hidden relative">
                    <motion.div
                      className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-transparent via-emerald-500 to-transparent"
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    />
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 absolute" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default SystemIndicators;
