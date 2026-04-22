import { Star, ArrowLeft } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { BottomNav } from '../components/BottomNav';
import { PosterCard } from '../components/PosterCard';
import { movies, series } from '../data/mockData';

export function FavoritesScreen() {
  const { favorites, setScreen, setSelectedMovieId, setSelectedSeriesId } = useAppStore();
  
  const favMovies = movies.filter(m => favorites.includes(m.id));
  const favSeries = series.filter(s => favorites.includes(s.id));
  const allFavorites = [...favMovies, ...favSeries];

  const handleClick = (item: typeof movies[0] | typeof series[0]) => {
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
        <Star size={22} className="text-yellow-400 fill-yellow-400" />
        <h1 className="text-xl font-bold text-white">Favoritos</h1>
        <span className="text-sm text-gray-400">({allFavorites.length})</span>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-y-auto scrollbar-hide pb-20">
        {allFavorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <Star size={48} className="mb-4 opacity-50" />
            <p className="text-lg">No tienes favoritos aun</p>
            <p className="text-sm">Agrega peliculas y series a tus favoritos</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-4">
            {allFavorites.map((item) => (
              <PosterCard
                key={item.id}
                id={item.id}
                title={item.title}
                year={item.year}
                rating={item.rating}
                poster={item.poster}
                languages={item.languages}
                onClick={() => handleClick(item)}
                isFavorite={true}
              />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
