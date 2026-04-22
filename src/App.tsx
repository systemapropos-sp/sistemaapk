import { useAppStore } from './store/useAppStore';
import { LoginScreen } from './screens/LoginScreen';
import { HomeScreen } from './screens/HomeScreen';
import { MoviesScreen } from './screens/MoviesScreen';
import { MovieDetailScreen } from './screens/MovieDetailScreen';
import { SeriesScreen } from './screens/SeriesScreen';
import { SeriesDetailScreen } from './screens/SeriesDetailScreen';
import { LiveTVScreen } from './screens/LiveTVScreen';
import { RadioScreen } from './screens/RadioScreen';
import { DocumentariesScreen } from './screens/DocumentariesScreen';
import { ConcertsScreen } from './screens/ConcertsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { FavoritesScreen } from './screens/FavoritesScreen';
import { SearchScreen } from './screens/SearchScreen';
import { Dialogs } from './components/Dialogs';

function App() {
  const currentScreen = useAppStore((s) => s.currentScreen);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login': return <LoginScreen />;
      case 'home': return <HomeScreen />;
      // Main section screens - each shows interior content directly
      case 'movies': return <MoviesScreen />;
      case 'series': return <SeriesScreen />;
      case 'liveTv': return <LiveTVScreen />;
      case 'radio': return <RadioScreen />;
      case 'documentaries': return <DocumentariesScreen />;
      case 'concerts': return <ConcertsScreen />;
      // Detail screens
      case 'movieDetail': return <MovieDetailScreen />;
      case 'seriesDetail': return <SeriesDetailScreen />;
      case 'settings': return <SettingsScreen />;
      case 'favorites': return <FavoritesScreen />;
      case 'search': return <SearchScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    <div className="w-screen h-screen bg-[#0D1117] text-white overflow-hidden relative">
      {renderScreen()}
      <Dialogs />
    </div>
  );
}

export default App;
