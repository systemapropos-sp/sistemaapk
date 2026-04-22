import { useState, useEffect, useCallback } from 'react';
import { Film, Search, Star, Grid3X3 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { BottomNav } from '../components/BottomNav';
import { CategorySidebar } from '../components/CategorySidebar';
import { PosterCard } from '../components/PosterCard';
import { movies, movieCategories } from '../data/mockData';

const backgrounds = [
  '/images/login-bg.jpg',
  '/images/hero-banner.jpg',
  '/images/hero-3.jpg',
  '/images/hero-4.jpg',
  '/images/hero-5.jpg',
];

export function MoviesScreen() {
  const { setScreen, setSelectedMovieId } = useAppStore();
  const [activeCategory, setActiveCategory] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'fav'>('grid');
  const [currentBg, setCurrentBg] = useState(0);

  // Rotating background every 5 seconds
  const nextBg = useCallback(() => {
    setCurrentBg((prev) => (prev + 1) % backgrounds.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextBg, 5000);
    return () => clearInterval(timer);
  }, [nextBg]);

  const handleMovieClick = (id: string) => {
    setSelectedMovieId(id);
    setScreen('movieDetail');
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Rotating background */}
      <div className="fixed inset-0 z-0">
        {backgrounds.map((bg, i) => (
          <img
            key={i}
            src={bg}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              i === currentBg ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[#0D1117]/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1117]/90 via-[#0D1117]/50 to-transparent z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 flex-1 flex flex-col">
        {/* Header */}
        <div className="h-[55px] bg-[#1A1D29]/80 backdrop-blur-sm border-b border-[#2D3142] flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Film size={20} className="text-[#C8102E]" />
            <h1 className="text-lg font-bold text-white">Peliculas</h1>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-lg cursor-pointer transition-colors ${viewMode === 'grid' ? 'bg-[#C8102E] text-white' : 'text-gray-400 hover:text-white'}`}><Grid3X3 size={16} /></button>
            <button onClick={() => setViewMode('fav')} className={`p-1.5 rounded-lg cursor-pointer transition-colors ${viewMode === 'fav' ? 'bg-[#C8102E] text-white' : 'text-gray-400 hover:text-white'}`}><Star size={16} /></button>
            <button onClick={() => setScreen('search')} className="p-1.5 rounded-lg text-gray-400 hover:text-white cursor-pointer transition-colors"><Search size={16} /></button>
          </div>
        </div>

        {/* Main: Sidebar + Grid */}
        <div className="flex-1 flex overflow-hidden">
          <CategorySidebar categories={movieCategories} activeCategory={activeCategory} onSelect={setActiveCategory} />
          <div className="flex-1 p-6 overflow-y-auto scrollbar-hide">
            {/* 3 large posters per row, well spaced */}
            <div className="grid grid-cols-3 gap-x-16 gap-y-10">
              {movies.map((movie) => (
                <PosterCard key={movie.id} id={movie.id} title={movie.title} year={movie.year} rating={movie.rating} poster={movie.poster} languages={movie.languages} onClick={() => handleMovieClick(movie.id)} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
