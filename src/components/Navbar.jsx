import React, { useState, useEffect } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { Bell, User, LogOut } from 'lucide-react';

const Navbar = ({ onLogout }) => {
  const [time, setTime] = useState(new Date());
  const { latency } = useSimulation();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-20 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8">
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold text-white">Dashboard Overview</h2>
        <div className="flex items-center gap-2 text-sm text-slate-400 mt-1">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
            Connected to Gateway
          </span>
          <span className="text-slate-600">|</span>
          <span>{latency}ms latency</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 bg-slate-800 rounded-full py-1.5 pl-1.5 pr-4 border border-slate-700">
          <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-200 leading-none">Admin User</span>
            <span className="text-[10px] text-emerald-500 uppercase tracking-wider font-bold">Authorized</span>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-red-500/10 text-slate-400 hover:text-red-400 border border-slate-700 hover:border-red-500/30 transition-all rounded-lg text-sm font-medium"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>

        <div className="h-10 w-px bg-slate-800"></div>
        
        <div className="text-right">
          <div className="text-lg font-mono font-semibold text-slate-200">
            {time.toLocaleTimeString()}
          </div>
          <div className="text-sm text-slate-500">
            {time.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
        
        <div className="h-10 w-px bg-slate-800"></div>
        
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
            <Bell className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-900"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
