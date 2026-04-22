import { create } from 'zustand';

export type Screen =
  | 'login'
  | 'home'
  // Section Previews (landing pages with rotating backgrounds)
  | 'movies'
  | 'series'
  | 'liveTv'
  | 'radio'
  | 'documentaries'
  | 'concerts'
  // Interior Grids (actual content with sidebar + posters)
  | 'moviesGrid'
  | 'seriesGrid'
  | 'liveTvGrid'
  | 'radioGrid'
  | 'documentariesGrid'
  | 'concertsGrid'
  // Detail screens
  | 'movieDetail'
  | 'seriesDetail'
  | 'settings'
  | 'favorites'
  | 'search';

export type DialogType =
  | 'none'
  | 'exit'
  | 'audio'
  | 'password'
  | 'macAddress'
  | 'language';

interface AppState {
  currentScreen: Screen;
  previousScreen: Screen | null;
  activeNavIndex: number;
  selectedMovieId: string | null;
  selectedSeriesId: string | null;
  selectedChannelId: string | null;
  activeDialog: DialogType;
  isLoggedIn: boolean;
  language: 'es' | 'en';
  searchQuery: string;
  favorites: string[];

  setScreen: (screen: Screen) => void;
  goBack: () => void;
  setActiveNavIndex: (index: number) => void;
  setSelectedMovieId: (id: string | null) => void;
  setSelectedSeriesId: (id: string | null) => void;
  setSelectedChannelId: (id: string | null) => void;
  setActiveDialog: (dialog: DialogType) => void;
  setIsLoggedIn: (logged: boolean) => void;
  setLanguage: (lang: 'es' | 'en') => void;
  setSearchQuery: (query: string) => void;
  toggleFavorite: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentScreen: 'login',
  previousScreen: null,
  activeNavIndex: 0,
  selectedMovieId: null,
  selectedSeriesId: null,
  selectedChannelId: null,
  activeDialog: 'none',
  isLoggedIn: false,
  language: 'es',
  searchQuery: '',
  favorites: [],

  setScreen: (screen) => set((state) => ({
    previousScreen: state.currentScreen,
    currentScreen: screen
  })),

  goBack: () => set((state) => ({
    currentScreen: state.previousScreen ?? 'home',
    previousScreen: null
  })),

  setActiveNavIndex: (index) => set({ activeNavIndex: index }),
  setSelectedMovieId: (id) => set({ selectedMovieId: id }),
  setSelectedSeriesId: (id) => set({ selectedSeriesId: id }),
  setSelectedChannelId: (id) => set({ selectedChannelId: id }),
  setActiveDialog: (dialog) => set({ activeDialog: dialog }),
  setIsLoggedIn: (logged) => set({ isLoggedIn: logged, currentScreen: logged ? 'home' : 'login' }),
  setLanguage: (lang) => set({ language: lang }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  toggleFavorite: (id) => set((state) => ({
    favorites: state.favorites.includes(id)
      ? state.favorites.filter(f => f !== id)
      : [...state.favorites, id]
  })),
}));
