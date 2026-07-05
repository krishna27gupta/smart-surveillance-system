import React, { useState } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { Camera, Maximize2, Minimize2, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LiveSurveillance = () => {
  const { deviceList, alerts, networkStatus } = useSimulation();
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeCamId, setActiveCamId] = useState(null);
  
  const isNetworkDown = networkStatus === 'Disconnected';
  
  const cameras = deviceList.filter(d => d.category === 'camera' && d.active);
  
  // Auto-select first camera if activeCamId is null or no longer valid
  React.useEffect(() => {
    if (cameras.length > 0 && (!activeCamId || !cameras.find(c => c.id === activeCamId))) {
      setActiveCamId(cameras[0].id);
    } else if (cameras.length === 0) {
      setActiveCamId(null);
    }
  }, [cameras, activeCamId]);

  const mainCamera = cameras.find(c => c.id === activeCamId);
  const isCameraActive = !!mainCamera && !isNetworkDown;

  // Determine which background image to use
  const getCameraBg = () => {
    if (!mainCamera) return '';
    const name = mainCamera.name.toLowerCase();
    if (name.includes('back') || name.includes('rear') || name.includes('yard')) {
      return '/backdoor_feed_bg.png';
    }
    return '/camera_feed_bg.png';
  };
  
  // Is there an active alert in the last 5 seconds?
  const recentAlert = alerts[0]?.timestamp && (new Date() - new Date(alerts[0].timestamp) < 5000);

  const VideoFeedContent = () => (
    <div className="relative w-full h-full bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
      {isCameraActive ? (
        <>
          {/* Realistic Camera Background Image with slow PTZ (Pan-Tilt-Zoom) panning effect */}
          <motion.div 
            key={activeCamId} // Force remount on camera switch to reset animation
            className="absolute inset-0 bg-cover bg-no-repeat scale-110" 
            style={{ backgroundImage: `url(${getCameraBg()})` }}
            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
            transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
          ></motion.div>

          {/* VCR Static Noise Overlay - Subtle */}
          <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

          {/* Authentic CRT Scanline Effect */}
          <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply" style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2) 50%, transparent 50%)', backgroundSize: '100% 4px' }}></div>
          
          {/* Subtle Animated High-Tech Sweep Line */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-[1px] bg-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.5)] pointer-events-none"
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 6, ease: "linear", repeat: Infinity }}
          />

          {/* Simulated Bounding Box for "Motion Detected" */}
          <AnimatePresence>
            {recentAlert && (
              <motion.div 
                initial={{ opacity: 0, x: -80, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, x: 250, y: -10, scale: 1.1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 5, ease: "linear" }}
                className="absolute top-[35%] left-[10%] w-[20%] h-[45%] border-2 border-red-500 bg-red-500/10 shadow-[0_0_15px_rgba(239,68,68,0.5)] pointer-events-none flex items-center justify-center"
              >
                {/* Simulated Thermal/Person Signature inside the box */}
                <div className="absolute w-[60%] h-[80%] bg-red-500/30 blur-2xl rounded-t-full rounded-b-md animate-pulse"></div>
                <div className="absolute w-[40%] h-[60%] bg-white/40 blur-xl rounded-t-full rounded-b-md"></div>
                <div className="absolute top-[10%] w-[30%] h-[20%] bg-white/60 blur-md rounded-full"></div>

                <div className="absolute -top-6 left-0 bg-red-500 text-white text-xs font-bold px-2 py-1 flex items-center gap-1">
                  <Radio className="w-3 h-3" />
                  HUMAN DETECTED (98%)
                </div>
                {/* Crosshairs */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-red-500"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-red-500"></div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-red-500"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-red-500"></div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Time overlay */}
          <div className="absolute bottom-4 right-4 text-emerald-400 font-mono text-sm bg-black/60 px-3 py-1.5 rounded backdrop-blur-sm shadow-xl">
            {new Date().toLocaleTimeString()}
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black">
          {/* Subtle noise for offline screen */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
          
          <div className="flex flex-col items-center justify-center z-10">
            {isNetworkDown ? (
              <>
                <Radio className="w-12 h-12 mb-3 text-red-500/50 animate-pulse" />
                <p className="font-bold tracking-widest text-red-500 text-lg">CONNECTION LOST</p>
                <p className="text-sm text-red-500/60 font-mono mt-1">ERR_GATEWAY_DISCONNECTED</p>
              </>
            ) : (
              <>
                <Camera className="w-12 h-12 mb-3 text-slate-500 opacity-30" />
                <p className="font-medium text-slate-400">Camera Feed Offline</p>
                <p className="text-sm text-slate-500 mt-1">Turn on camera in device controls</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Standard Inline Component */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <Camera className="w-5 h-5 text-slate-300" />
              <h3 className="text-lg font-semibold text-white">Live Feed: {mainCamera ? mainCamera.name : 'Offline'}</h3>
            </div>
            
            {/* Camera Switcher Tabs */}
            {cameras.length > 1 && (
              <div className="flex items-center gap-2">
                {cameras.map(cam => (
                  <button
                    key={cam.id}
                    onClick={() => setActiveCamId(cam.id)}
                    className={`text-xs px-3 py-1 rounded-full transition-colors ${
                      activeCamId === cam.id 
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {cam.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            {isCameraActive ? (
              <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 px-3 py-1 rounded-full">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                <span className="text-xs font-bold text-red-500 tracking-wider">LIVE</span>
              </div>
            ) : isNetworkDown ? (
              <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 px-3 py-1 rounded-full">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="text-xs font-bold text-red-500 tracking-wider">NO SIGNAL</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-slate-700/50 px-3 py-1 rounded-full border border-slate-600/50">
                <div className="w-2 h-2 rounded-full bg-slate-500"></div>
                <span className="text-xs font-bold text-slate-400 tracking-wider">OFFLINE</span>
              </div>
            )}
            <button 
              onClick={() => setIsExpanded(true)}
              className="text-slate-400 hover:text-white transition-colors p-1"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-inner">
          <VideoFeedContent />
        </div>
      </div>

      {/* Full-Screen Overlay Component */}
      <AnimatePresence>
        {isExpanded && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-4 md:p-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="w-full h-full max-w-7xl max-h-screen relative flex flex-col"
            >
              <div className="flex justify-between items-center mb-4 absolute top-4 left-6 right-6 z-10 bg-black/50 p-4 rounded-xl backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-4">
                  {isCameraActive && (
                    <div className="flex items-center gap-2 bg-red-500/20 border border-red-500/50 px-4 py-1.5 rounded-full">
                      <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_12px_rgba(239,68,68,1)]"></div>
                      <span className="text-sm font-bold text-red-500 tracking-widest">REC / LIVE</span>
                    </div>
                  )}
                  <h2 className="text-2xl font-bold text-white tracking-widest uppercase">{mainCamera ? mainCamera.name : 'Signal Lost'}</h2>
                </div>
                <button 
                  onClick={() => setIsExpanded(false)}
                  className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-lg transition-colors"
                >
                  <Minimize2 className="w-6 h-6" />
                </button>
              </div>
              
              <div className="w-full h-full">
                <VideoFeedContent />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LiveSurveillance;
