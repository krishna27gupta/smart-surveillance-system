import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

const SimulationContext = createContext(null);

export const useSimulation = () => useContext(SimulationContext);

export const SimulationProvider = ({ children }) => {
  const [deviceList, setDeviceList] = useState([
    {
      id: 'camera-main',
      name: 'Main Gate Camera',
      type: 'Video Surveillance',
      iconName: 'Video',
      battery: '100%',
      signal: 'Strong',
      firmware: 'v2.4.1',
      active: true,
      category: 'camera'
    },
    {
      id: 'sensor-peri',
      name: 'Perimeter Motion Sensor',
      type: 'PIR Sensor',
      iconName: 'Wifi',
      battery: '82%',
      signal: 'Medium',
      firmware: 'v1.1.0',
      active: true,
      category: 'sensor'
    },
    {
      id: 'alarm-siren',
      name: 'Siren System',
      type: 'Audible Alarm',
      iconName: 'BellRing',
      battery: 'AC Power',
      signal: 'Strong',
      firmware: 'v3.0.2',
      active: false,
      category: 'alarm'
    }
  ]);

  const [alerts, setAlerts] = useState([]);
  const [logs, setLogs] = useState([]);
  const [latency, setLatency] = useState(120);
  const [networkStatus, setNetworkStatus] = useState('Connected');

  // Add a log entry with optional step metadata for timeline
  const addLog = useCallback((message, type = 'info', step = 'System Info') => {
    setLogs((prev) => [{ id: Date.now(), timestamp: new Date(), message, type, step }, ...prev].slice(0, 50));
  }, []);

  const addDevice = useCallback((newDevice) => {
    setDeviceList(prev => [...prev, newDevice]);
    addLog(`New device "${newDevice.name}" added to the network`, 'success');
  }, [addLog]);

  const removeDevice = useCallback((id) => {
    setDeviceList(prev => {
      const deviceToRemove = prev.find(d => d.id === id);
      if (deviceToRemove) {
        addLog(`Device "${deviceToRemove.name}" removed from network`, 'warning');
      }
      return prev.filter(d => d.id !== id);
    });
  }, [addLog]);

  // Trigger an alert
  const triggerAlert = useCallback((message, severity = 'high') => {
    const newAlert = { id: Date.now(), timestamp: new Date(), message, read: false, severity };
    setAlerts((prev) => [newAlert, ...prev].slice(0, 20));
    
    addLog(`Motion detected by sensors`, 'warning', 'Detection');
    
    // Simulate timeline sequence
    setTimeout(() => {
      addLog(`Camera activated to track movement`, 'info', 'Action');
    }, 500);
    
    setTimeout(() => {
      addLog(`ALERT DISPATCHED: ${message}`, 'warning', 'Transmission');
      
      // Toast notification with severity colors
      if (severity === 'high') {
        toast.error(message, { description: new Date().toLocaleTimeString(), duration: 5000, icon: '🚨' });
      } else if (severity === 'medium') {
        toast.warning(message, { description: new Date().toLocaleTimeString(), duration: 5000, icon: '⚠️' });
      } else {
        toast.info(message, { description: new Date().toLocaleTimeString(), duration: 5000, icon: 'ℹ️' });
      }
    }, 1200);

    // Auto-trigger alarm if there is an alarm device
    setDeviceList(prev => {
      const hasAlarmOff = prev.some(d => d.category === 'alarm' && !d.active);
      
      if (hasAlarmOff) {
        setTimeout(() => addLog(`Siren sequence activated automatically`, 'error', 'Response'), 2000);
        
        // Automatically turn off the siren after 8 seconds
        setTimeout(() => {
          setDeviceList(currentList => currentList.map(d => 
            d.category === 'alarm' ? { ...d, active: false } : d
          ));
          addLog(`Siren sequence deactivated. System returning to standby.`, 'success', 'System Info');
        }, 10000);
      }

      return prev.map(dev => {
        if (dev.category === 'alarm') {
          return { ...dev, active: true };
        }
        return dev;
      });
    });
  }, [addLog]);

  // Toggle device state
  const toggleDevice = (id) => {
    setDeviceList((prev) => prev.map(dev => {
      if (dev.id === id) {
        const newState = !dev.active;
        addLog(`${dev.name} turned ${newState ? 'ON' : 'OFF'}`, 'info');
        return { ...dev, active: newState };
      }
      return dev;
    }));
  };

  // Simulation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      if (networkStatus === 'Disconnected') {
        setLatency(0);
        return; // Stop simulating events when disconnected
      }

      setLatency(Math.floor(Math.random() * (200 - 80 + 1) + 80));

      const hasActiveSensor = deviceList.some(d => d.category === 'sensor' && d.active);
      const hasActiveCamera = deviceList.some(d => d.category === 'camera' && d.active);

      if (hasActiveSensor && hasActiveCamera) {
        if (Math.random() < 0.05) {
          const severities = ['low', 'medium', 'high'];
          const randomSeverity = severities[Math.floor(Math.random() * severities.length)];
          triggerAlert(`Motion Detected in Sector ${Math.floor(Math.random() * 9) + 1}G`, randomSeverity);
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [deviceList, triggerAlert, networkStatus]);

  // Network Failure Toggle
  const toggleNetworkStatus = useCallback(() => {
    setNetworkStatus(prev => {
      const newStatus = prev === 'Connected' ? 'Disconnected' : 'Connected';
      if (newStatus === 'Disconnected') {
        addLog('CRITICAL: Network connection lost. Data flow halted.', 'error', 'System Error');
        toast.error('Network Failure Simulated', { duration: 5000 });
      } else {
        addLog('Network connection restored. Syncing...', 'success', 'System Info');
        toast.success('Network Restored', { duration: 3000 });
      }
      return newStatus;
    });
  }, [addLog]);

  // Initial log
  useEffect(() => {
    addLog('System initialized and connected to Gateway.', 'success');
  }, [addLog]);

  const isSirenActive = deviceList.some(d => d.category === 'alarm' && d.active);

  return (
    <SimulationContext.Provider
      value={{
        deviceList,
        toggleDevice,
        addDevice,
        removeDevice,
        alerts,
        logs,
        latency,
        triggerAlert,
        isSirenActive,
        networkStatus,
        toggleNetworkStatus
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
};
