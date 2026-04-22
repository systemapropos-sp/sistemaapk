import { User, Settings, Lock, Globe, FileText, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { BottomNav } from '../components/BottomNav';

const settingsItems = [
  { id: 'account', label: 'Mi Cuenta', labelEn: 'My Account', icon: User, description: 'User information and subscription' },
  { id: 'preferences', label: 'Preferencias', labelEn: 'Preferences', icon: Settings, description: 'App preferences and playback' },
  { id: 'parental', label: 'Control Parental', labelEn: 'Parental Control', icon: Lock, description: 'PIN-protected content filtering' },
  { id: 'language', label: 'Idioma', labelEn: 'Language', icon: Globe, description: 'Change app language' },
  { id: 'terms', label: 'Terminos y Condiciones', labelEn: 'Terms and Conditions', icon: FileText, description: 'Legal information' },
];

export function SettingsScreen() {
  const { setActiveDialog, language } = useAppStore();

  const handleClick = (id: string) => {
    if (id === 'language') {
      setActiveDialog('language');
    } else if (id === 'parental') {
      setActiveDialog('password');
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="h-[60px] bg-[#1A1D29] border-b border-[#2D3142] flex items-center px-6">
        <h1 className="text-xl font-bold text-white">Ajustes</h1>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-y-auto scrollbar-hide pb-20">
        <div className="max-w-2xl mx-auto space-y-3">
          {settingsItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className="w-full flex items-center gap-4 p-4 bg-[#1A1D29] rounded-xl border border-[#2D3142] hover:border-[#C8102E] hover:bg-[#23263a] transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0D1117] flex items-center justify-center group-hover:bg-[#C8102E]/20 transition-colors">
                  <Icon size={22} className="text-[#C8102E]" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">{language === 'es' ? item.label : item.labelEn}</p>
                  <p className="text-sm text-gray-400">{item.description}</p>
                </div>
                <ChevronRight size={20} className="text-gray-500 group-hover:text-[#C8102E] transition-colors" />
              </button>
            );
          })}
        </div>

        {/* Account Info Card */}
        <div className="max-w-2xl mx-auto mt-6 bg-[#1A1D29] rounded-xl border border-[#2D3142] p-6">
          <h3 className="text-lg font-bold text-white mb-4">Informacion de Cuenta</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Usuario</span>
              <span className="text-white">Demo User</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Estado</span>
              <span className="text-green-400">Activo</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Vencimiento</span>
              <span className="text-white">10 Mayo 2026</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Dispositivos</span>
              <span className="text-white">1 / 3</span>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
