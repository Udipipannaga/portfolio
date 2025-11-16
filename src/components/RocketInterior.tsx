import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Rocket, ChevronDown } from "lucide-react";
import { SolarSystemWindow } from "./SolarSystemWindow";

interface RocketInteriorProps {
  onTeleport: () => void;
}

export function RocketInterior({ onTeleport }: RocketInteriorProps) {
  const [isZooming, setIsZooming] = useState(false);

  const handleTeleport = () => {
    setIsZooming(true);
    setTimeout(() => {
      onTeleport();
    }, 1500);
  };

  return (
    <div className="w-full h-full relative bg-gradient-to-b from-slate-800 to-slate-900 overflow-hidden">
      {/* Rocket Interior Structure */}
      <div className={`absolute inset-0 transition-all duration-1500 ${isZooming ? 'opacity-70' : 'opacity-100'}`}>
        {/* Top curved ceiling */}
        <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-700 to-transparent rounded-b-[50%] transition-all duration-1500 ${isZooming ? 'animate-pulse' : ''}`} />
        
        {/* Side panels */}
        <div className={`absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-700 to-transparent transition-all duration-1500 ${isZooming ? 'animate-pulse' : ''}`} />
        <div className={`absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-700 to-transparent transition-all duration-1500 ${isZooming ? 'animate-pulse' : ''}`} />
        
        {/* Control panels on sides */}
        <div className={`absolute left-8 top-1/4 space-y-2 transition-all duration-1500 ${isZooming ? 'opacity-80' : 'opacity-100'}`}>
          {[...Array(6)].map((_, i) => (
            <div key={`left-${i}`} className={`w-12 h-8 bg-slate-600/50 border border-cyan-500/30 rounded ${isZooming ? 'border-cyan-400 shadow-lg shadow-cyan-500/50' : ''}`} />
          ))}
        </div>
        <div className={`absolute right-8 top-1/4 space-y-2 transition-all duration-1500 ${isZooming ? 'opacity-80' : 'opacity-100'}`}>
          {[...Array(6)].map((_, i) => (
            <div key={`right-${i}`} className={`w-12 h-8 bg-slate-600/50 border border-cyan-500/30 rounded ${isZooming ? 'border-cyan-400 shadow-lg shadow-cyan-500/50' : ''}`} />
          ))}
        </div>

        {/* Bottom floor panels */}
        <div className={`absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-700 to-transparent transition-all duration-1500 ${isZooming ? 'animate-pulse' : ''}`} />
        
        {/* Rivets and details */}
        <div className="absolute top-20 left-20">
          <div className="flex gap-4">
            {[...Array(10)].map((_, i) => (
              <div key={`rivet-top-${i}`} className="w-2 h-2 rounded-full bg-slate-500" />
            ))}
          </div>
        </div>
      </div>

      {/* Main Window showing Solar System */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="relative">
          {/* Window frame */}
          <div className="relative">
            {/* Outer frame */}
            <div className={`absolute -inset-6 bg-gradient-to-br from-slate-600 to-slate-700 rounded-3xl shadow-2xl transition-all duration-1500 ${
              isZooming ? 'shadow-cyan-500/50 scale-110' : ''
            }`} />
            
            {/* Window glass effect */}
            <div className={`relative w-[70vw] h-[70vh] max-w-5xl max-h-[600px] bg-black rounded-2xl overflow-hidden border-8 border-slate-500 shadow-inner transition-all duration-1500 ${
              isZooming ? "scale-[8] border-cyan-400 shadow-2xl shadow-cyan-500/50" : "scale-100"
            }`}>
              <SolarSystemWindow onClickWindow={handleTeleport} />
              
              {/* Glass reflection effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full pointer-events-none" />
            </div>

            {/* Window corner bolts */}
            {[
              { top: -12, left: -12 },
              { top: -12, right: -12 },
              { bottom: -12, left: -12 },
              { bottom: -12, right: -12 },
            ].map((pos, i) => (
              <div
                key={i}
                className={`absolute w-6 h-6 bg-slate-600 rounded-full border-2 border-slate-400 transition-all duration-1500 ${
                  isZooming ? 'border-cyan-400 shadow-lg shadow-cyan-500/50' : ''
                }`}
                style={pos}
              >
                <div className="absolute inset-1 bg-slate-700 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* UI Overlay */}
      <div className={`absolute inset-0 pointer-events-none z-20 transition-opacity duration-500 ${isZooming ? 'opacity-0' : 'opacity-100'}`}>
        {/* Top HUD */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 text-center space-y-4 pointer-events-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Rocket className="h-8 w-8 text-cyan-400" />
            <h1 className="text-white text-4xl md:text-6xl">Mission Control</h1>
          </div>
          <p className="text-cyan-300 text-lg md:text-xl">Click the window to teleport to portfolio</p>
        </div>

        {/* Bottom CTA */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 pointer-events-auto">
          <Button
            onClick={handleTeleport}
            size="lg"
            className="bg-cyan-500 hover:bg-cyan-600 text-white gap-2 px-8 py-6 text-lg shadow-lg shadow-cyan-500/50"
            disabled={isZooming}
          >
            <Rocket className="h-6 w-6" />
            Initiate Teleport
          </Button>
          <div className="flex items-center gap-2 text-white/60 animate-bounce">
            <ChevronDown className="h-5 w-5" />
            <span className="text-sm">Click window or button above</span>
          </div>
        </div>

        {/* Status indicators */}
        <div className="absolute top-8 left-8 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-sm">SYSTEMS ONLINE</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
            <span className="text-cyan-400 text-sm">TELEPORT READY</span>
          </div>
        </div>
      </div>

      {/* Teleport animation overlay */}
      {isZooming && (
        <div className="absolute inset-0 bg-white animate-pulse pointer-events-none" 
          style={{ 
            animation: "fadeIn 1.5s ease-in-out",
            opacity: 0.8 
          }} 
        />
      )}
    </div>
  );
}