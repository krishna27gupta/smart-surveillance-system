import React from 'react';
import ActivityLogs from '../ActivityLogs';
import { Download, Filter } from 'lucide-react';

const LogsView = () => {
  return (
    <div className="space-y-6 min-h-[600px] h-[calc(100vh-12rem)] flex flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">System Logs</h2>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex items-center gap-2 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 relative">
        <div className="absolute inset-0">
          <ActivityLogs fullHeight={true} />
        </div>
      </div>
    </div>
  );
};

export default LogsView;
