import { Play, Youtube, Star, ArrowLeft, Calendar, Clock } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { BottomNav } from '../components/BottomNav';
import { movies } from '../data/mockData';

export function MovieDetailScreen() {
  const { selectedMovieId, goBack, setActiveDialog, favorites, toggleFavorite } = useAppStore();
  const movie = movies.find(m => m.id === selectedMovieId) ?? movies[0];
  const isFav = favorites.includes(movie.id);

  return (
    <div className="w-full h-full flex flex-col">
      {/* Backdrop */}
      <div className="relative h-[50%]">
        <img src={movie.backdrop} alt={movie.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/50 to-transparent" />
        
        {/* Back button */}
        <button 
          onClick={goBack}
          className="absolute top-4 left-4 p-2 bg-black/50 rounded-lg hover:bg-[#C8102E] transition-colors cursor-pointer"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 px-8 -mt-20 relative z-10 pb-20 overflow-y-auto scrollbar-hide">
        <h1 className="text-3xl font-bold text-white mb-3">{movie.title}</h1>
        
        {/* Genre tags */}
        <div className="flex gap-2 mb-4">
          {movie.genres.map((g) => (
            <span key={g} className="bg-[#C8102E] text-white text-xs font-bold px-3 py-1 transform -skew-x-12">
              {g.toUpperCase()}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mb-5">
          <button 
            onClick={() => setActiveDialog('audio')}
            className="flex items-center gap-2 bg-[#C8102E] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#a00d24] transition-colors cursor-pointer"
          >
            <Play size={18} fill="white" />
            VER AHORA
          </button>
          <button className="flex items-center gap-2 bg-[#FF0000] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#cc0000] transition-colors cursor-pointer">
            <Youtube size={18} />
            VER TRAILER
          </button>
          <button 
            onClick={() => toggleFavorite(movie.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              isFav ? 'bg-yellow-500 text-black' : 'bg-[#2D3142] text-white hover:bg-[#3D4152]'
            }`}
          >
            <Star size={18} fill={isFav ? 'black' : 'none'} />
            {isFav ? 'FAVORITO' : 'AGREGAR A FAVORITO'}
          </button>
        </div>

        {/* Metadata */}
        <div className="flex items-center gap-4 mb-5 text-sm text-gray-300">
          <span className="flex items-center gap-1"><Calendar size={14} /> {movie.year}</span>
          {movie.hd && <span className="bg-[#C8102E] text-white text-xs font-bold px-2 py-0.5">HD</span>}
          <span className="bg-gray-600 text-white text-xs font-bold px-2 py-0.5">{movie.pg}</span>
          <span className="flex items-center gap-1"><Clock size={14} /> {movie.duration}</span>
          <span className="flex items-center gap-1 text-yellow-400"><Star size={14} fill="currentColor" /> {movie.rating}</span>
        </div>

        {/* Synopsis */}
        <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-3xl">{movie.synopsis}</p>

        {/* Actors */}
        <div>
          <h3 className="text-lg font-bold text-white mb-3">Actores</h3>
          <div className="flex gap-4">
            {movie.actors.map((actor) => (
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

      <BottomNav />
    </div>
  );
}
