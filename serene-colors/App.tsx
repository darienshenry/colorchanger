
import React from 'react';

const App: React.FC = () => {
  return (
    <div className="relative w-full h-full overflow-hidden bg-white dark:bg-slate-950">
      {/* Container for the amorphous background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
        <div className="blob blob-4"></div>
      </div>
      
      {/* Global Smoothing Layer: Reduced slightly to prevent color washing out */}
      <div className="absolute inset-0 backdrop-blur-[100px] pointer-events-none"></div>

      {/* Increased white center glow for "brightness" */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.4)_0%,transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none"></div>

      {/* Subtle vignettes for depth, keeping it light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(255,255,255,0.2)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.4)_100%)] pointer-events-none"></div>

      {/* Dithering Grain Layer */}
      <div 
        className="grain" 
        style={{ filter: 'url(#noiseFilter)' }}
      ></div>
    </div>
  );
};

export default App;
