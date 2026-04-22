import { useState, useEffect, useCallback } from 'react';
import { Search, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { BottomNav } from '../components/BottomNav';
import { movies } from '../data/mockData';

const heroSlides = [
  {
    image: '/images/hero-banner.jpg',
    title: 'AVATAR: ASHES OF ERIDU',
    genres: ['FANTASIA', 'AVENTURA'],
    synopsis: 'Una epica aventura de fantasia donde los personajes azules deben enfrentar una amenaza volcanica que destruira su hogar.',
  },
  {
    image: '/images/hero-got.jpg',
    title: 'GAME OF THRONES: IRON REIGN',
    genres: ['DRAMA', 'FANTASIA'],
    synopsis: 'En los Siete Reinos, las grandes casas luchan por el Trono de Hierro mientras una amenaza oscura se avecina desde el norte.',
  },
  {
    image: '/images/hero-3.jpg',
    title: 'INTERSTELLAR ODYSSEY',
    genres: ['CIENCIA FICCION', 'AVENTURA'],
    synopsis: 'Un astronauta solitario debe salvar a la humanidad explorando los confines del universo en una estacion espacial abandonada.',
  },
  {
    image: '/images/hero-4.jpg',
    title: 'NITRO NIGHTS',
    genres: ['ACCION', 'CARRERAS'],
    synopsis: 'Carreras callejeras de alta velocidad por las calles de Tokio. El destino de un corredor legandario esta en juego.',
  },
  {
    image: '/images/hero-5.jpg',
    title: 'PRIMAL ODYSSEY',
    genres: ['AVENTURA', 'FAMILIAR'],
    synopsis: 'Un grupo de exploradores queda atrapado en una isla prehistorica donde los dinosaurios aun dominan la tierra.',
  },
];

export function HomeScreen() {
  const { setScreen, setActiveNavIndex } = useAppStore();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback((index: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsTransitioning(false);
    }, 300);
  }, []);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % heroSlides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);
  }, [currentSlide, goToSlide]);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const now = new Date();
  const dateStr = now.toLocaleDateString('es-ES', { 
    weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' 
  }).toUpperCase();

  const slide = heroSlides[currentSlide];

  return (
    <div className="w-full h-full flex flex-col">
      {/* Hero Section with rotating background */}
      <div className="relative h-[55%] w-full overflow-hidden">
        {/* Background images */}
        {heroSlides.map((s, i) => (
          <img
            key={i}
            src={s.image}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              i === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        
        {/* Dark overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1117]/80 via-transparent to-[#0D1117]/40 z-10" />

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 flex justify-between items-center p-4 z-20">
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" alt="SmartTV" className="w-8 h-8" />
            <span className="font-bold text-white text-lg">SmartTV</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-300 text-sm">
              <Calendar size={16} />
              <span>VENCE: 10 MAYO 2026</span>
            </div>
            <div className="flex items-center gap-2 text-white text-sm">
              <span>{dateStr}</span>
            </div>
            <button 
              onClick={() => setScreen('search')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            >
              <Search size={20} />
            </button>
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/40 rounded-full hover:bg-[#C8102E] transition-colors cursor-pointer"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/40 rounded-full hover:bg-[#C8102E] transition-colors cursor-pointer"
        >
          <ChevronRight size={24} />
        </button>

        {/* Hero Content */}
        <div 
          className={`absolute bottom-16 left-8 right-8 z-20 transition-all duration-500 ${
            isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          <div className="flex gap-2 mb-3">
            {slide.genres.map((g) => (
              <span key={g} className="bg-[#C8102E] text-white text-xs font-bold px-3 py-1 rounded-sm transform -skew-x-12">
                {g}
              </span>
            ))}
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 text-shadow-lg">{slide.title}</h1>
          <p className="text-gray-300 text-sm max-w-lg mb-4">{slide.synopsis}</p>
          <button 
            onClick={() => { setActiveNavIndex(0); setScreen('movies'); }}
            className="bg-[#C8102E] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#a00d24] transition-colors cursor-pointer"
          >
            VER AHORA
          </button>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === currentSlide ? 'w-8 bg-[#C8102E]' : 'w-4 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content Row - BIGGER posters, tighter spacing */}
      <div className="flex-1 px-6 py-4 overflow-hidden">
        <h2 className="text-xl font-bold text-white mb-3">Recomendadas para ti</h2>
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
          {movies.map((movie) => (
            <div
              key={movie.id}
              onClick={() => { setActiveNavIndex(0); setScreen('movies'); }}
              className="flex-shrink-0 w-[180px] cursor-pointer group"
            >
              <div className="aspect-[2/3] rounded-lg overflow-hidden bg-[#1A1D29] mb-1.5 group-hover:ring-2 group-hover:ring-[#C8102E] transition-all group-hover:scale-105">
                <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm text-white truncate font-medium">{movie.title}</p>
              <p className="text-xs text-gray-400">{movie.year}</p>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
