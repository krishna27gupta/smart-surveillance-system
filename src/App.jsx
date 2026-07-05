import React, { useState, useEffect } from 'react';
import { SimulationProvider, useSimulation } from './context/SimulationContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import SystemIndicators from './components/SystemIndicators';
import LiveSurveillance from './components/LiveSurveillance';
import DeviceControls from './components/DeviceControls';
import AlertsPanel from './components/AlertsPanel';
import ActivityLogs from './components/ActivityLogs';
import DevicesView from './components/views/DevicesView';
import AlertsView from './components/views/AlertsView';
import LogsView from './components/views/LogsView';
import AnalyticsView from './components/views/AnalyticsView';
import LoginView from './components/views/LoginView';
import { AlertTriangle, Activity, CheckCircle, Clock } from 'lucide-react';
import { Toaster } from 'sonner';

const DashboardContent = () => {
  const { alerts, deviceList, networkStatus } = useSimulation();

  const activeDevicesCount = deviceList.filter(d => d.active).length;
  const isNetworkDown = networkStatus === 'Disconnected';

  return (
    <div className="space-y-6">
      <SystemIndicators />
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 shadow-lg flex items-center gap-4">
          <div className="bg-emerald-500/20 p-3 rounded-lg text-emerald-500"><Activity className="w-6 h-6" /></div>
          <div>
            <p className="text-slate-400 text-sm">Total Alerts Today</p>
            <p className="text-2xl font-bold text-white">{alerts.length}</p>
          </div>
        </div>
        <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 shadow-lg flex items-center gap-4">
          <div className="bg-blue-500/20 p-3 rounded-lg text-blue-500"><CheckCircle className="w-6 h-6" /></div>
          <div>
            <p className="text-slate-400 text-sm">Active Devices</p>
            <p className="text-2xl font-bold text-white">{activeDevicesCount} / {deviceList.length}</p>
          </div>
        </div>
        <div className={`bg-slate-800 rounded-xl p-4 border shadow-lg flex items-center gap-4 ${isNetworkDown ? 'border-red-500/50' : 'border-slate-700'}`}>
          <div className={`p-3 rounded-lg ${isNetworkDown ? 'bg-red-500/20 text-red-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-sm">System Status</p>
            <p className={`text-xl font-bold ${isNetworkDown ? 'text-red-500' : 'text-emerald-500'}`}>
              {isNetworkDown ? 'CRITICAL FAILURE' : 'Healthy'}
            </p>
          </div>
        </div>
        <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 shadow-lg flex items-center gap-4">
          <div className="bg-purple-500/20 p-3 rounded-lg text-purple-500"><Clock className="w-6 h-6" /></div>
          <div>
            <p className="text-slate-400 text-sm">Last Event Time</p>
            <p className="text-lg font-bold text-white">
              {alerts.length > 0 ? new Date(alerts[0].timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 min-h-[400px]">
          <LiveSurveillance />
        </div>
        <div className="flex flex-col gap-6">
          <DeviceControls />
          <AlertsPanel />
        </div>
      </div>
      <div className="h-[600px] shadow-2xl rounded-2xl overflow-hidden border border-slate-700">
        <ActivityLogs />
      </div>
    </div>
  );
};

const ProtectedAppContent = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { isSirenActive } = useSimulation();

  return (
    <div className={`flex h-screen bg-[#0b1121] overflow-hidden text-slate-200 selection:bg-emerald-500/30 transition-colors duration-500 ${isSirenActive ? 'bg-red-950/40' : ''}`}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout} />
      
      <div className="flex-1 flex flex-col relative h-full">
        {/* Global Siren Warning Banner */}
        {isSirenActive && (
          <div className="bg-red-600 text-white font-bold py-2 px-4 flex items-center justify-center gap-3 animate-pulse shadow-[0_0_20px_rgba(220,38,38,0.5)] z-50">
            <AlertTriangle className="w-6 h-6" />
            <span className="tracking-widest text-lg">EMERGENCY SIREN ACTIVE</span>
            <AlertTriangle className="w-6 h-6" />
          </div>
        )}

        <Navbar onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar relative z-10">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <DashboardContent />}
            {activeTab === 'devices' && <DevicesView />}
            {activeTab === 'alerts' && <AlertsView />}
            {activeTab === 'logs' && <LogsView />}
            {activeTab === 'analytics' && <AnalyticsView />}
            {activeTab === 'settings' && (
              <div className="flex items-center justify-center h-64 text-slate-500">
                Settings Module under construction
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthChecked, setIsAuthChecked] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
    setIsAuthChecked(true);
  }, []);

  const handleLogin = () => {
    localStorage.setItem('isAuth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuth');
    setIsAuthenticated(false);
  };

  if (!isAuthChecked) return null;

  return (
    <>
      <Toaster theme="dark" position="top-right" />
      {isAuthenticated ? (
        <SimulationProvider>
          <ProtectedAppContent onLogout={handleLogout} />
        </SimulationProvider>
      ) : (
        <LoginView onLogin={handleLogin} />
      )}
    </>
  );
}

export default App;
