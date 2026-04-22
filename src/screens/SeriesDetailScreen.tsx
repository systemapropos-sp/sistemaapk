import { Play, Star, ArrowLeft, Calendar } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { BottomNav } from '../components/BottomNav';
import { series } from '../data/mockData';

export function SeriesDetailScreen() {
  const { selectedSeriesId, goBack, setActiveDialog, favorites, toggleFavorite } = useAppStore();
  const [selectedSeason, setSelectedSeason] = useState(1);
  const s = series.find(item => item.id === selectedSeriesId) ?? series[0];
  const isFav = favorites.includes(s.id);
  const seasonEpisodes = s.episodes.filter(e => e.season === selectedSeason);

  return (
    <div className="w-full h-full flex flex-col">
      <div className="relative h-[45%]">
        <img src={s.backdrop} alt={s.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/50 to-transparent" />
        <button 
          onClick={goBack}
          className="absolute top-4 left-4 p-2 bg-black/50 rounded-lg hover:bg-[#C8102E] transition-colors cursor-pointer"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      <div className="flex-1 px-8 -mt-16 relative z-10 pb-20 flex gap-6 overflow-hidden">
        {/* Left: Info */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <h1 className="text-3xl font-bold text-white mb-3">{s.title}</h1>
          
          <div className="flex gap-2 mb-4">
            {s.genres.map((g) => (
              <span key={g} className="bg-[#C8102E] text-white text-xs font-bold px-3 py-1 transform -skew-x-12">{g.toUpperCase()}</span>
            ))}
          </div>

          <div className="flex gap-3 mb-5">
            <button 
              onClick={() => setActiveDialog('audio')}
              className="flex items-center gap-2 bg-[#C8102E] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#a00d24] transition-colors cursor-pointer"
            >
              <Play size={18} fill="white" />
              VER AHORA
            </button>
            <button 
              onClick={() => toggleFavorite(s.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                isFav ? 'bg-yellow-500 text-black' : 'bg-[#2D3142] text-white hover:bg-[#3D4152]'
              }`}
            >
              <Star size={18} fill={isFav ? 'black' : 'none'} />
              {isFav ? 'FAVORITO' : 'FAVORITO'}
            </button>
          </div>

          <div className="flex items-center gap-4 mb-5 text-sm text-gray-300">
            <span className="flex items-center gap-1"><Calendar size={14} /> {s.year}</span>
            {s.hd && <span className="bg-[#C8102E] text-white text-xs font-bold px-2 py-0.5">HD</span>}
            <span className="bg-gray-600 text-white text-xs font-bold px-2 py-0.5">{s.pg}</span>
            <span className="flex items-center gap-1 text-yellow-400"><Star size={14} fill="currentColor" /> {s.rating}</span>
          </div>

          <p className="text-gray-300 text-sm leading-relaxed mb-6">{s.synopsis}</p>

          <div>
            <h3 className="text-lg font-bold text-white mb-3">Actores</h3>
            <div className="flex gap-4">
              {s.actors.map((actor) => (
                <div key={actor.name} className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-[#2D3142] flex items-center justify-center mb-1">
                    <span className="text-lg font-bold text-gray-400">{actor.name.charAt(0)}</span>
                  </div>
                  <span className="text-xs text-gray-400 text-center max-w-[80px] truncate">{actor.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Episodes */}
        <div className="w-[350px] bg-[#1A1D29] rounded-xl p-4 border border-[#2D3142]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Episodios</h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">Temporada</span>
              <select 
                value={selectedSeason} 
                onChange={(e) => setSelectedSeason(Number(e.target.value))}
                className="bg-[#0D1117] border border-[#2D3142] text-white text-sm rounded px-2 py-1 outline-none focus:border-[#C8102E]"
              >
                {Array.from({ length: s.seasons }, (_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="space-y-2 overflow-y-auto max-h-[300px] scrollbar-hide">
            {seasonEpisodes.map((ep) => (
              <div 
                key={ep.number} 
                className="flex items-center gap-3 p-3 bg-[#0D1117] rounded-lg hover:bg-[#2D3142] cursor-pointer transition-colors"
              >
                <span className="text-sm text-gray-400 w-6">{ep.number}</span>
                <div className="flex-1">
                  <p className="text-sm text-white truncate">{ep.title}</p>
                  <div className="flex gap-1 mt-1">
                    {ep.languages.map((l) => (
                      <span key={l} className="text-[9px] bg-[#2D3142] text-gray-300 px-1 rounded">{l}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
