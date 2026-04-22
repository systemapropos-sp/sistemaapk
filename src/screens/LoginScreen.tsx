import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { LogIn, Eye, EyeOff } from 'lucide-react';

export function LoginScreen() {
  const { setIsLoggedIn, setActiveDialog, setLanguage, language } = useAppStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [activeField, setActiveField] = useState<'username' | 'password'>('username');

  const handleLogin = () => {
    if (username && password) {
      setIsLoggedIn(true);
    }
  };

  const keys = [
    ['1','2','3','4','5','6','7','8','9','0'],
    ['Q','W','E','R','T','Y','U','I','O','P'],
    ['A','S','D','F','G','H','J','K','L','Ñ'],
    ['Z','X','C','V','B','N','M','@','.','-'],
  ];

  const handleKeyPress = (key: string) => {
    if (activeField === 'username') {
      setUsername(prev => prev + key);
    } else {
      setPassword(prev => prev + key);
    }
  };

  const handleBackspace = () => {
    if (activeField === 'username') {
      setUsername(prev => prev.slice(0, -1));
    } else {
      setPassword(prev => prev.slice(0, -1));
    }
  };

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0">
        <img src="/images/login-bg.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0D1117]/70 backdrop-blur-sm" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <img src="/images/logo.png" alt="SmartTV" className="w-16 h-16" />
          <span className="text-3xl font-bold text-white">SmartTV</span>
        </div>

        {/* Login Form */}
        <div className="bg-[#1A1D29]/90 backdrop-blur-md rounded-2xl p-8 border border-[#2D3142] shadow-2xl">
          {/* Username */}
          <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-2">USERNAME</label>
            <input
              type="text"
              value={username}
              onFocus={() => { setActiveField('username'); setShowKeyboard(true); }}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#0D1117] border border-[#2D3142] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E] outline-none transition-colors"
              placeholder="Enter username"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-2">PASSWORD</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onFocus={() => { setActiveField('password'); setShowKeyboard(true); }}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0D1117] border border-[#2D3142] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E] outline-none transition-colors pr-10"
                placeholder="Enter password"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Language Toggle */}
          <div className="mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={language === 'en'}
                onChange={(e) => setLanguage(e.target.checked ? 'en' : 'es')}
                className="w-4 h-4 accent-[#C8102E] rounded"
              />
              <span className="text-sm text-gray-400">Change to English language</span>
            </label>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleLogin}
              className="w-full bg-[#C8102E] text-white font-semibold py-3 rounded-lg hover:bg-[#a00d24] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogIn size={18} />
              INICIAR SESION
            </button>
            <button
              onClick={() => setActiveDialog('macAddress')}
              className="w-full border border-[#2D3142] text-gray-300 py-3 rounded-lg hover:bg-[#2D3142] transition-colors cursor-pointer"
            >
              MOSTRAR MAC ADDRESS
            </button>
          </div>
        </div>

        {/* On-screen Keyboard */}
        {showKeyboard && (
          <div className="mt-4 bg-[#1A1D29]/95 backdrop-blur-md rounded-xl p-4 border border-[#2D3142]">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs text-gray-400 uppercase">
                {activeField === 'username' ? 'Username' : 'Password'}
              </span>
              <button onClick={() => setShowKeyboard(false)} className="text-gray-400 hover:text-white cursor-pointer">
                ✕
              </button>
            </div>
            {keys.map((row, ri) => (
              <div key={ri} className="flex gap-1 mb-1 justify-center">
                {row.map((key) => (
                  <button
                    key={key}
                    onClick={() => handleKeyPress(key)}
                    className="min-w-[36px] h-10 bg-[#0D1117] border border-[#2D3142] rounded text-white text-sm font-medium hover:bg-[#2D3142] hover:border-[#C8102E] transition-colors cursor-pointer px-2"
                  >
                    {key}
                  </button>
                ))}
              </div>
            ))}
            <div className="flex gap-1 justify-center mt-1">
              <button onClick={handleBackspace} className="h-10 px-4 bg-[#0D1117] border border-[#2D3142] rounded text-white text-sm hover:bg-[#2D3142] hover:border-[#C8102E] transition-colors cursor-pointer">
                ⌫
              </button>
              <button onClick={() => handleKeyPress(' ')} className="h-10 px-12 bg-[#0D1117] border border-[#2D3142] rounded text-white text-sm hover:bg-[#2D3142] hover:border-[#C8102E] transition-colors cursor-pointer">
                SPACE
              </button>
              <button onClick={() => handleKeyPress('.')} className="h-10 px-4 bg-[#0D1117] border border-[#2D3142] rounded text-white text-sm hover:bg-[#2D3142] hover:border-[#C8102E] transition-colors cursor-pointer">
                .
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
