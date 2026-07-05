import React from 'react';
import { useSimulation } from '../../context/SimulationContext';
import { AlertTriangle, Clock, MapPin, Video, Search } from 'lucide-react';
import { format } from 'date-fns';

const AlertsView = () => {
  const { alerts } = useSimulation();

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Alert History</h2>
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search alerts..." 
            className="bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
      </div>

      <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-xl overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1 custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50 text-slate-400 border-b border-slate-700">
                <th className="p-4 font-semibold w-16 text-center">ID</th>
                <th className="p-4 font-semibold">Timestamp</th>
                <th className="p-4 font-semibold">Event Classification</th>
                <th className="p-4 font-semibold">Location</th>
                <th className="p-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {alerts.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-slate-500">
                    No alerts recorded yet.
                  </td>
                </tr>
              ) : (
                alerts.map((alert, index) => (
                  <tr key={alert.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors group">
                    <td className="p-4 text-center font-mono text-sm text-slate-500">#{alerts.length - index}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-slate-300">
                        <Clock className="w-4 h-4 text-slate-500" />
                        {format(new Date(alert.timestamp), 'MMM dd, yyyy HH:mm:ss')}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-red-500/20 p-1.5 rounded-md">
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                        </div>
                        <span className="font-medium text-red-400">{alert.message}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-slate-400">
                        <MapPin className="w-4 h-4" />
                        Sector 7G (Main Gate)
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <button className="text-slate-400 hover:text-emerald-400 transition-colors bg-slate-900/50 p-2 rounded-lg border border-slate-700 hover:border-emerald-500/50">
                        <Video className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AlertsView;
