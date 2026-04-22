import { Star } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

interface PosterCardProps {
  id: string;
  title: string;
  year: number;
  rating: number;
  poster: string;
  languages: string[];
  onClick?: () => void;
  isFavorite?: boolean;
}

export function PosterCard({ id, title, year, rating, poster, languages, onClick, isFavorite }: PosterCardProps) {
  const { favorites, toggleFavorite } = useAppStore();
  const fav = isFavorite ?? favorites.includes(id);

  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer"
      tabIndex={0}
    >
      <div className="relative rounded-2xl overflow-hidden bg-[#1A1D29] aspect-[2/3] shadow-lg transition-all duration-200 group-hover:ring-[3px] group-hover:ring-[#C8102E] group-hover:scale-[1.03] group-hover:shadow-[0_0_25px_rgba(200,16,46,0.4)]">
        <img 
          src={poster} 
          alt={title}
          className="w-full h-full object-cover"
        />
        
        {/* Rating badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/80 rounded-md px-2 py-1">
          <Star size={14} className="text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-bold text-yellow-400">{rating}</span>
        </div>

        {/* Favorite button */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite(id); }}
          className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-[#C8102E] transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
        >
          <Star size={18} className={fav ? 'text-yellow-400 fill-yellow-400' : 'text-white'} />
        </button>

        {/* HD badge */}
        <div className="absolute top-3 left-3 bg-[#C8102E] text-white text-xs font-bold px-2 py-1 rounded-md">
          HD
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      
      {/* Title */}
      <p className="mt-3 text-lg font-bold text-white truncate">{title}</p>
      
      {/* Meta */}
      <div className="flex items-center gap-2 mt-1">
        <span className="text-sm text-gray-400">{year}</span>
        <div className="flex gap-1">
          {languages.map((lang) => (
            <span key={lang} className="text-xs bg-[#2D3142] text-gray-300 px-2 py-0.5 rounded font-medium">
              {lang}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
