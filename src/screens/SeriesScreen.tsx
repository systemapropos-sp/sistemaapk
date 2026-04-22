import { useState, useEffect, useCallback } from 'react';
import { Tv, Search, Star, Grid3X3 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { BottomNav } from '../components/BottomNav';
import { CategorySidebar } from '../components/CategorySidebar';
import { PosterCard } from '../components/PosterCard';
import { series, seriesCategories } from '../data/mockData';

const backgrounds = [
  '/images/hero-got.jpg',
  '/images/bg-series.jpg',
  '/images/login-bg.jpg',
  '/images/hero-banner.jpg',
  '/images/hero-5.jpg',
];

export function SeriesScreen() {
  const { setScreen, setSelectedSeriesId } = useAppStore();
  const [activeCategory, setActiveCategory] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'fav'>('grid');
  const [currentBg, setCurrentBg] = useState(0);

  const nextBg = useCallback(() => {
    setCurrentBg((prev) => (prev + 1) % backgrounds.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextBg, 5000);
    return () => clearInterval(timer);
  }, [nextBg]);

  const handleSeriesClick = (id: string) => {
    setSelectedSeriesId(id);
    setScreen('seriesDetail');
  };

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
            <Tv size={20} className="text-[#C8102E]" />
            <h1 className="text-lg font-bold text-white">Series</h1>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-lg cursor-pointer transition-colors ${viewMode === 'grid' ? 'bg-[#C8102E] text-white' : 'text-gray-400 hover:text-white'}`}><Grid3X3 size={16} /></button>
            <button onClick={() => setViewMode('fav')} className={`p-1.5 rounded-lg cursor-pointer transition-colors ${viewMode === 'fav' ? 'bg-[#C8102E] text-white' : 'text-gray-400 hover:text-white'}`}><Star size={16} /></button>
            <button onClick={() => setScreen('search')} className="p-1.5 rounded-lg text-gray-400 hover:text-white cursor-pointer transition-colors"><Search size={16} /></button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <CategorySidebar categories={seriesCategories} activeCategory={activeCategory} onSelect={setActiveCategory} />
          <div className="flex-1 p-6 overflow-y-auto scrollbar-hide">
            <div className="grid grid-cols-3 gap-x-16 gap-y-10">
              {series.map((s) => (
                <PosterCard key={s.id} id={s.id} title={s.title} year={s.year} rating={s.rating} poster={s.poster} languages={s.languages} onClick={() => handleSeriesClick(s.id)} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
