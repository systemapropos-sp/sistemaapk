import { useState, useEffect, useCallback } from 'react';
import { RadioTower, Search, Menu } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { BottomNav } from '../components/BottomNav';
import { channels, channelCategories } from '../data/mockData';

const backgrounds = [
  '/images/cat-livetv.jpg',
  '/images/bg-livetv-2.jpg',
  '/images/login-bg.jpg',
  '/images/hero-banner.jpg',
  '/images/hero-4.jpg',
];

export function LiveTVScreen() {
  const { setScreen } = useAppStore();
  const [activeCategory, setActiveCategory] = useState(0);
  const [selectedChannel, setSelectedChannel] = useState(channels[0]);
  const [showMenu, setShowMenu] = useState(false);
  const [currentBg, setCurrentBg] = useState(0);

  const nextBg = useCallback(() => {
    setCurrentBg((prev) => (prev + 1) % backgrounds.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextBg, 5000);
    return () => clearInterval(timer);
  }, [nextBg]);

  const filteredChannels = activeCategory === 0 
    ? channels 
    : channels.filter(c => c.category === channelCategories[activeCategory]);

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
        <div className="h-[55px] bg-[#1A1D29]/80 backdrop-blur-sm border-b border-[#2D3142] flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <RadioTower size={20} className="text-[#C8102E]" />
            <h1 className="text-lg font-bold text-white">Canales TV</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setScreen('search')} className="p-2 rounded-lg text-gray-400 hover:text-white cursor-pointer"><Search size={18} /></button>
            <button onClick={() => setShowMenu(!showMenu)} className="p-2 rounded-lg text-gray-400 hover:text-white cursor-pointer"><Menu size={18} /></button>
          </div>
        </div>

        {showMenu && (
          <div className="absolute top-[55px] right-4 bg-[#1A1D29] border border-[#2D3142] rounded-xl p-4 z-50 w-[250px] shadow-2xl">
            <div className="space-y-2">
              {['Buscar canal', 'Favoritos', 'Ver EPG', 'Configuracion'].map((item) => (
                <button key={item} className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-[#2D3142] hover:text-white rounded-lg transition-colors cursor-pointer">{item}</button>
              ))}
            </div>
          </div>
        )}

        <div className="flex-1 flex overflow-hidden">
          <div className="w-[220px] bg-[#1A1D29]/80 backdrop-blur-sm border-r border-[#2D3142] flex flex-col">
            <div className="p-3 border-b border-[#2D3142]"><span className="text-xs text-gray-400 uppercase">Categorias</span></div>
            <div className="flex-1 overflow-y-auto scrollbar-hide">
              {channelCategories.map((cat, i) => (
                <button key={cat} onClick={() => setActiveCategory(i)} className={`w-full text-left px-3 py-2 text-sm transition-all cursor-pointer border-l-[3px] ${activeCategory === i ? 'border-[#C8102E] bg-[#C8102E]/10 text-white' : 'border-transparent text-gray-400 hover:text-white hover:bg-[#2D3142]/50'}`}>{cat}</button>
              ))}
            </div>
          </div>

          <div className="w-[300px] bg-[#0D1117]/60 backdrop-blur-sm border-r border-[#2D3142] flex flex-col">
            <div className="p-3 border-b border-[#2D3142]"><span className="text-xs text-gray-400 uppercase">Canales ({filteredChannels.length})</span></div>
            <div className="flex-1 overflow-y-auto scrollbar-hide">
              {filteredChannels.map((ch) => (
                <button key={ch.id} onClick={() => setSelectedChannel(ch)} className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-all cursor-pointer ${selectedChannel.id === ch.id ? 'bg-[#C8102E]/20 text-white border-l-[3px] border-[#C8102E]' : 'text-gray-400 hover:text-white hover:bg-[#2D3142]/50 border-l-[3px] border-transparent'}`}>
                  <span className="text-xs text-gray-500 w-[40px]">{ch.number}</span>
                  <div className="w-8 h-8 rounded bg-[#2D3142] flex items-center justify-center"><span className="text-xs font-bold">{ch.name.charAt(0)}</span></div>
                  <span className="truncate">{ch.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 bg-black/40 flex items-center justify-center relative">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#1A1D29] flex items-center justify-center mx-auto mb-3"><RadioTower size={36} className="text-[#C8102E]" /></div>
              <p className="text-white font-semibold">{selectedChannel.name}</p>
              <p className="text-gray-400 text-sm">Canal {selectedChannel.number}</p>
            </div>
            <div className="absolute bottom-4 right-4 bg-[#C8102E] text-white text-xs px-3 py-1.5 rounded-lg">Presione boton menu para ver opciones</div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
