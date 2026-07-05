import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { AlertTriangle, Clock, Zap, WifiOff } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

const AlertsPanel = () => {
  const { alerts, triggerAlert, deviceList, networkStatus, toggleNetworkStatus } = useSimulation();
  
  const hasActiveSensor = deviceList.some(d => d.category === 'sensor' && d.active);
  const isNetworkDown = networkStatus === 'Disconnected';

  const getSeverityStyles = (severity) => {
    switch (severity) {
      case 'low': return 'border-yellow-500/30 bg-yellow-500/10 text-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]';
      case 'medium': return 'border-orange-500/30 bg-orange-500/10 text-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.3)]';
      case 'high': 
      default:
        return 'border-red-500/30 bg-red-500/10 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]';
    }
  };

  const getSeverityBgStyles = (severity) => {
    switch (severity) {
      case 'low': return 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]';
      case 'medium': return 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]';
      case 'high': 
      default:
        return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]';
    }
  };

  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl flex flex-col max-h-[350px]">
      <div className="flex flex-col gap-4 mb-6">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          Recent Alerts
        </h3>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => triggerAlert('Manual simulation trigger activated', 'high')}
            disabled={!hasActiveSensor || isNetworkDown}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              hasActiveSensor && !isNetworkDown
                ? 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20' 
                : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
            }`}
          >
            <Zap className="w-4 h-4" />
            Simulate Motion
          </button>
          
          <button
            onClick={toggleNetworkStatus}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              isNetworkDown
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30' 
                : 'bg-orange-500/10 text-orange-400 border border-orange-500/30 hover:bg-orange-500/20'
            }`}
          >
            <WifiOff className="w-4 h-4" />
            {isNetworkDown ? 'Restore Network' : 'Simulate Network Failure'}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
        <AnimatePresence>
          {alerts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-center text-slate-500 py-8"
            >
              No recent alerts
            </motion.div>
          ) : (
            alerts.slice(0, 10).map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`border rounded-xl p-4 flex gap-4 items-start relative overflow-hidden ${getSeverityStyles(alert.severity)}`}
              >
                {/* Glowing edge indicator */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${getSeverityBgStyles(alert.severity)}`}></div>
                
                <div className="bg-black/20 p-2 rounded-lg">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-200">{alert.message}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span>{formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}</span>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AlertsPanel;
