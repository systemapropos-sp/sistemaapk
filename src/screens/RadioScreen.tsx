import { useState, useEffect, useCallback } from 'react';
import { Radio, Play, Pause, Volume2 } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { radioStations } from '../data/mockData';

const backgrounds = [
  '/images/cat-radio.jpg',
  '/images/bg-radio-2.jpg',
  '/images/hero-4.jpg',
  '/images/hero-3.jpg',
  '/images/cat-concerts.jpg',
];

export function RadioScreen() {
  const [selectedStation, setSelectedStation] = useState(radioStations[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBg, setCurrentBg] = useState(0);

  const nextBg = useCallback(() => {
    setCurrentBg((prev) => (prev + 1) % backgrounds.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextBg, 5000);
    return () => clearInterval(timer);
  }, [nextBg]);

  return (
    <div className="w-full h-full flex flex-col">
      <div className="fixed inset-0 z-0">
        {backgrounds.map((bg, i) => (
          <img key={i} src={bg} alt="" className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === currentBg ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <div className="absolute inset-0 bg-[#0D1117]/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1117]/90 via-[#0D1117]/50 to-transparent z-10" />
      </div>

      <div className="relative z-20 flex-1 flex flex-col">
        <div className="h-[55px] bg-[#1A1D29]/80 backdrop-blur-sm border-b border-[#2D3142] flex items-center px-6 gap-3">
          <Radio size={20} className="text-[#C8102E]" />
          <h1 className="text-lg font-bold text-white">Radio</h1>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-[400px] bg-[#0D1117]/60 backdrop-blur-sm border-r border-[#2D3142] flex flex-col">
            <div className="p-3 border-b border-[#2D3142]"><span className="text-xs text-gray-400 uppercase">Emisoras ({radioStations.length})</span></div>
            <div className="flex-1 overflow-y-auto scrollbar-hide">
              {radioStations.map((station) => (
                <button key={station.id} onClick={() => { setSelectedStation(station); setIsPlaying(true); }} className={`w-full flex items-center gap-4 px-4 py-3 transition-all cursor-pointer border-l-[3px] ${selectedStation.id === station.id ? 'border-[#C8102E] bg-[#C8102E]/10 text-white' : 'border-transparent text-gray-400 hover:text-white hover:bg-[#2D3142]/50'}`}>
                  <span className="text-xs text-gray-500 w-[40px]">{station.number}</span>
                  <div className="w-10 h-10 rounded-full bg-[#2D3142] flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold">{station.name.charAt(0)}</span></div>
                  <div className="text-left"><p className="text-sm font-medium truncate">{station.name}</p><p className="text-xs text-gray-500">{station.genre}</p></div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 bg-[#0D1117]/40 flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-[#1A1D29] border-4 border-[#2D3142] flex items-center justify-center mx-auto mb-6 relative">
                {isPlaying && <div className="absolute inset-0 rounded-full border-4 border-[#C8102E] animate-pulse" />}
                <Radio size={48} className={isPlaying ? 'text-[#C8102E]' : 'text-gray-500'} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">{selectedStation.name}</h2>
              <p className="text-gray-400 mb-6">{selectedStation.genre}</p>
              <div className="flex items-center justify-center gap-6">
                <button className="p-3 text-gray-400 hover:text-white transition-colors cursor-pointer"><Volume2 size={20} /></button>
                <button onClick={() => setIsPlaying(!isPlaying)} className="w-16 h-16 bg-[#C8102E] rounded-full flex items-center justify-center hover:bg-[#a00d24] transition-colors cursor-pointer shadow-lg shadow-red-900/30">
                  {isPlaying ? <Pause size={28} fill="white" /> : <Play size={28} fill="white" className="ml-1" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
