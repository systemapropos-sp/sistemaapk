import { useAppStore } from '../store/useAppStore';
import { Check, Globe, Wifi } from 'lucide-react';

export function Dialogs() {
  const { activeDialog } = useAppStore();

  if (activeDialog === 'none') return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      {activeDialog === 'exit' && <ExitDialog />}
      {activeDialog === 'audio' && <AudioDialog />}
      {activeDialog === 'macAddress' && <MacDialog />}
      {activeDialog === 'language' && <LanguageDialog />}
      {activeDialog === 'password' && <PasswordDialog />}
    </div>
  );
}

function ExitDialog() {
  const { setActiveDialog, setScreen } = useAppStore();
  return (
    <div className="bg-[#1A1D29] rounded-xl p-6 w-[400px] border border-[#2D3142] shadow-2xl">
      <h2 className="text-xl font-bold text-white mb-4">Aviso</h2>
      <p className="text-gray-300 mb-6">Seguro que desea salir?</p>
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setActiveDialog('none')}
          className="px-4 py-2 text-white hover:bg-[#2D3142] rounded-lg transition-colors cursor-pointer"
        >
          NO
        </button>
        <button
          onClick={() => { setActiveDialog('none'); setScreen('login'); }}
          className="px-4 py-2 bg-[#C8102E] text-white rounded-lg hover:bg-[#a00d24] transition-colors cursor-pointer"
        >
          SI
        </button>
      </div>
    </div>
  );
}

function AudioDialog() {
  const { setActiveDialog } = useAppStore();
  return (
    <div className="bg-[#1A1D29] rounded-xl p-6 w-[450px] border border-[#2D3142] shadow-2xl">
      <h2 className="text-lg font-bold text-white mb-4">Seleccion de audio</h2>
      <div className="space-y-3 mb-6">
        <label className="flex items-center gap-3 p-3 bg-[#0D1117] rounded-lg cursor-pointer hover:bg-[#2D3142] transition-colors">
          <input type="checkbox" className="w-5 h-5 accent-[#C8102E]" defaultChecked />
          <span className="text-white">Espanol</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-[#0D1117] rounded-lg cursor-pointer hover:bg-[#2D3142] transition-colors">
          <input type="checkbox" className="w-5 h-5 accent-[#C8102E]" />
          <span className="text-white">Ingles</span>
        </label>
      </div>
      <button
        onClick={() => setActiveDialog('none')}
        className="w-full py-2 bg-[#C8102E] text-white rounded-lg hover:bg-[#a00d24] transition-colors cursor-pointer"
      >
        ATRAS
      </button>
    </div>
  );
}

function MacDialog() {
  const { setActiveDialog } = useAppStore();
  return (
    <div className="bg-[#1A1D29] rounded-xl p-6 w-[400px] border border-[#2D3142] shadow-2xl">
      <div className="flex items-center gap-3 mb-4">
        <Wifi size={24} className="text-[#C8102E]" />
        <h2 className="text-lg font-bold text-white">MAC Address</h2>
      </div>
      <div className="bg-[#0D1117] rounded-lg p-4 mb-6 text-center">
        <p className="text-gray-400 text-sm mb-1">WIFI</p>
        <p className="text-white text-lg font-mono">02:00:00:00:00:00</p>
      </div>
      <button
        onClick={() => setActiveDialog('none')}
        className="w-full py-2 bg-[#C8102E] text-white rounded-lg hover:bg-[#a00d24] transition-colors cursor-pointer"
      >
        ATRAS
      </button>
    </div>
  );
}

function LanguageDialog() {
  const { setActiveDialog, setLanguage, language } = useAppStore();
  return (
    <div className="bg-[#1A1D29] rounded-xl p-6 w-[400px] border border-[#2D3142] shadow-2xl">
      <div className="flex items-center gap-3 mb-4">
        <Globe size={24} className="text-[#C8102E]" />
        <h2 className="text-lg font-bold text-white">Seleccionar Idioma</h2>
      </div>
      <div className="space-y-2 mb-6">
        {['en', 'es'].map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang as 'es' | 'en')}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors cursor-pointer ${
              language === lang ? 'bg-[#C8102E] text-white' : 'bg-[#0D1117] text-gray-300 hover:bg-[#2D3142]'
            }`}
          >
            <span className="text-2xl">{lang === 'en' ? '🇺🇸' : '🇪🇸'}</span>
            <span className="font-medium">{lang === 'en' ? 'English' : 'Espanol'}</span>
            {language === lang && <Check size={18} className="ml-auto" />}
          </button>
        ))}
      </div>
      <button
        onClick={() => setActiveDialog('none')}
        className="w-full py-2 bg-[#C8102E] text-white rounded-lg hover:bg-[#a00d24] transition-colors cursor-pointer"
      >
        ATRAS
      </button>
    </div>
  );
}

function PasswordDialog() {
  const { setActiveDialog } = useAppStore();
  return (
    <div className="bg-[#1A1D29] rounded-xl p-6 w-[400px] border border-[#2D3142] shadow-2xl">
      <h2 className="text-lg font-bold text-white mb-4">Ingrese Contrasena</h2>
      <div className="flex justify-center gap-3 mb-6">
        {[0,1,2,3].map((i) => (
          <div key={i} className="w-12 h-12 bg-[#0D1117] border border-[#2D3142] rounded-lg flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full" />
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => setActiveDialog('none')}
          className="flex-1 py-2 text-white hover:bg-[#2D3142] rounded-lg transition-colors cursor-pointer"
        >
          CANCELAR
        </button>
        <button
          onClick={() => setActiveDialog('none')}
          className="flex-1 py-2 bg-[#C8102E] text-white rounded-lg hover:bg-[#a00d24] transition-colors cursor-pointer"
        >
          ACEPTAR
        </button>
      </div>
    </div>
  );
}
