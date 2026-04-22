import { Film, Tv, RadioTower, Radio, BookOpen, Music, Settings, LogOut } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { navItems } from '../data/mockData';

const iconMap: Record<string, React.ReactNode> = {
  Film: <Film size={36} strokeWidth={2.5} />,
  Tv: <Tv size={36} strokeWidth={2.5} />,
  RadioTower: <RadioTower size={36} strokeWidth={2.5} />,
  Radio: <Radio size={36} strokeWidth={2.5} />,
  BookOpen: <BookOpen size={36} strokeWidth={2.5} />,
  Music: <Music size={36} strokeWidth={2.5} />,
  Settings: <Settings size={36} strokeWidth={2.5} />,
  LogOut: <LogOut size={36} strokeWidth={2.5} />,
};

const screenMap: Record<number, string> = {
  0: 'movies', 1: 'series', 2: 'liveTv', 3: 'radio',
  4: 'documentaries', 5: 'concerts', 6: 'settings', 7: 'exit'
};

export function BottomNav() {
  const { activeNavIndex, setActiveNavIndex, setScreen, setActiveDialog, language } = useAppStore();

  const handleNav = (index: number) => {
    setActiveNavIndex(index);
    const screen = screenMap[index];
    if (screen === 'exit') {
      setActiveDialog('exit');
    } else {
      setScreen(screen as any);
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-[130px] bg-gradient-to-t from-[#0D1117] via-[#1A1D29] to-[#1A1D29] border-t-[3px] border-[#2D3142] z-50 flex items-center justify-around px-4 shadow-[0_-8px_40px_rgba(0,0,0,0.7)]">
      {navItems.map((item, i) => {
        const isActive = activeNavIndex === i;
        return (
          <button
            key={item.id}
            onClick={() => handleNav(i)}
            className={`
              flex flex-col items-center justify-center gap-2 rounded-2xl transition-all duration-200
              min-w-[130px] h-[105px] cursor-pointer
              ${isActive 
                ? 'bg-gradient-to-t from-[#C8102E] via-[#C8102E] to-[#e01432] text-white shadow-[0_0_35px_rgba(200,16,46,0.7)] scale-[1.12] border-2 border-[#ff1f44]/50' 
                : 'text-gray-500 hover:text-white hover:bg-[#2D3142]/60 hover:scale-[1.08] hover:shadow-[0_0_20px_rgba(200,16,46,0.3)] hover:ring-2 hover:ring-[#C8102E]/50'
              }
            `}
          >
            <div className={`${isActive ? 'drop-shadow-lg' : ''}`}>
              {iconMap[item.icon]}
            </div>
            <span className={`font-bold uppercase tracking-wider ${isActive ? 'text-[16px]' : 'text-[14px]'}`}>
              {language === 'es' ? item.label : item.labelEn}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
