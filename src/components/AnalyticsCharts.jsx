import React, { useMemo } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AnalyticsCharts = ({ fullHeight = false }) => {
  const { logs } = useSimulation();

  // Generate fake historical data combined with recent logs
  const data = useMemo(() => {
    const timeNow = new Date();
    const points = [];
    
    // Base static history for visual appeal
    for (let i = 10; i >= 0; i--) {
      const d = new Date(timeNow.getTime() - i * 60000);
      points.push({
        time: `${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}`,
        events: Math.floor(Math.random() * 5) + 1,
      });
    }

    // Add recent data based on logs
    if (logs.length > 0) {
       points[points.length - 1].events += logs.filter(l => (timeNow - new Date(l.timestamp)) < 60000).length;
    }

    return points;
  }, [logs.length]); // Updating chart slightly when logs change

  return (
    <div className={`bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl flex flex-col ${fullHeight ? 'h-full' : 'h-[400px]'}`}>
      <h3 className="text-lg font-semibold text-white mb-6">Activity Timeline (Events/min)</h3>
      
      <div className="flex-1 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc' }}
              itemStyle={{ color: '#10b981' }}
            />
            <Area 
              type="monotone" 
              dataKey="events" 
              stroke="#10b981" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorEvents)" 
              isAnimationActive={false} // Disable to avoid jumping on frequent updates
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
