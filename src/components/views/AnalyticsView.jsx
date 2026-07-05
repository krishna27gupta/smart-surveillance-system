import React from 'react';
import AnalyticsCharts from '../AnalyticsCharts';
import { useSimulation } from '../../context/SimulationContext';
import { Activity, Zap, Server, Shield } from 'lucide-react';

const AnalyticsView = () => {
  const { logs, alerts, latency } = useSimulation();

  const stats = [
    { title: 'Total Events Today', value: logs.length + 124, icon: Activity, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'Critical Alerts', value: alerts.length, icon: Zap, color: 'text-red-400', bg: 'bg-red-500/10' },
    { title: 'System Uptime', value: '99.9%', icon: Server, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { title: 'Threats Blocked', value: '14', icon: Shield, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ];

  return (
    <div className="space-y-6 h-full flex flex-col">
      <h2 className="text-2xl font-bold text-white mb-2">Advanced Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${stat.bg}`}>
                <Icon className={`w-7 h-7 ${stat.color}`} />
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-100">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex-1 mt-6">
        <AnalyticsCharts />
      </div>
    </div>
  );
};

export default AnalyticsView;
