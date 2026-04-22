import { useState } from 'react';
import { Search, ArrowLeft, Mic } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { BottomNav } from '../components/BottomNav';
import { PosterCard } from '../components/PosterCard';
import { movies, series } from '../data/mockData';

export function SearchScreen() {
  const { setScreen, setSelectedMovieId, setSelectedSeriesId } = useAppStore();
  const [query, setQuery] = useState('');
  const [showKeyboard, setShowKeyboard] = useState(true);

  const allContent = [...movies, ...series];
  const results = query.length > 0 
    ? allContent.filter(item => item.title.toLowerCase().includes(query.toLowerCase()))
    : [];

  const keys = [
    ['1','2','3','4','5','6','7','8','9','0'],
    ['Q','W','E','R','T','Y','U','I','O','P'],
    ['A','S','D','F','G','H','J','K','L','Ñ'],
    ['Z','X','C','V','B','N','M','@','.','-'],
  ];

  const handleKeyPress = (key: string) => {
    setQuery(prev => prev + key);
  };

  const handleBackspace = () => {
    setQuery(prev => prev.slice(0, -1));
  };

  const handleResultClick = (item: typeof allContent[0]) => {
    if ('seasons' in item) {
      setSelectedSeriesId(item.id);
      setScreen('seriesDetail');
    } else {
      setSelectedMovieId(item.id);
      setScreen('movieDetail');
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="h-[60px] bg-[#1A1D29] border-b border-[#2D3142] flex items-center px-6 gap-4">
        <button 
          onClick={() => setScreen('home')}
          className="p-2 hover:bg-[#2D3142] rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1 relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowKeyboard(true)}
            placeholder="Buscar peliculas, series, canales..."
            className="w-full bg-[#0D1117] border border-[#2D3142] rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E] outline-none transition-colors"
          />
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>
        <button className="p-2 hover:bg-[#2D3142] rounded-lg transition-colors cursor-pointer">
          <Mic size={20} className="text-gray-400" />
        </button>
      </div>

      {/* Results */}
      <div className="flex-1 p-6 overflow-y-auto scrollbar-hide pb-4">
        {query.length > 0 && (
          <p className="text-sm text-gray-400 mb-4">{results.length} resultados para "{query}"</p>
        )}
        {results.length > 0 ? (
          <div className="grid grid-cols-5 gap-5">
            {results.map((item) => (
              <PosterCard
                key={item.id}
                id={item.id}
                title={item.title}
                year={item.year}
                rating={item.rating}
                poster={item.poster}
                languages={item.languages}
                onClick={() => handleResultClick(item)}
              />
            ))}
          </div>
        ) : query.length > 0 ? (
          <div className="flex flex-col items-center justify-center text-gray-400 mt-20">
            <Search size={48} className="mb-4 opacity-50" />
            <p className="text-lg">No se encontraron resultados</p>
            <p className="text-sm">Intenta con otra busqueda</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400 mt-20">
            <p className="text-sm">Escribe para buscar contenido</p>
          </div>
        )}
      </div>

      {/* On-screen Keyboard */}
      {showKeyboard && (
        <div className="bg-[#1A1D29] border-t border-[#2D3142] p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-400">Teclado</span>
            <button 
              onClick={() => setShowKeyboard(false)} 
              className="text-gray-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>
          {keys.map((row, ri) => (
            <div key={ri} className="flex gap-1 mb-1 justify-center">
              {row.map((key) => (
                <button
                  key={key}
                  onClick={() => handleKeyPress(key)}
                  className="min-w-[40px] h-11 bg-[#0D1117] border border-[#2D3142] rounded text-white text-sm font-medium hover:bg-[#2D3142] hover:border-[#C8102E] transition-colors cursor-pointer px-2.5"
                >
                  {key}
                </button>
              ))}
            </div>
          ))}
          <div className="flex gap-1 justify-center mt-1">
            <button onClick={handleBackspace} className="h-11 px-5 bg-[#0D1117] border border-[#2D3142] rounded text-white text-sm hover:bg-[#2D3142] hover:border-[#C8102E] transition-colors cursor-pointer">
              ⌫
            </button>
            <button onClick={() => handleKeyPress(' ')} className="h-11 px-16 bg-[#0D1117] border border-[#2D3142] rounded text-white text-sm hover:bg-[#2D3142] hover:border-[#C8102E] transition-colors cursor-pointer">
              SPACE
            </button>
            <button onClick={() => setQuery('')} className="h-11 px-5 bg-[#0D1117] border border-[#2D3142] rounded text-white text-sm hover:bg-[#2D3142] hover:border-[#C8102E] transition-colors cursor-pointer">
              CLEAR
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
