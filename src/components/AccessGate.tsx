import React, { useState } from 'react';
import { Lock, KeyRound, Eye, EyeOff, ShieldCheck, AlertCircle } from 'lucide-react';

const PASSCODE_STORAGE_KEY = 'thaiat_app_unlocked_v1';
const VALID_PASSCODE = 'Anhduy123';

const AccessGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(PASSCODE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (isUnlocked) {
    return <>{children}</>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === VALID_PASSCODE) {
      try {
        localStorage.setItem(PASSCODE_STORAGE_KEY, 'true');
      } catch {
        // Ignore storage errors in restricted modes
      }
      setError('');
      setIsUnlocked(true);
    } else {
      setError('Mật mã không chính xác. Vui lòng kiểm tra và thử lại!');
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#2a0808] via-[#450a0a] to-[#1c0505] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#FDFBF7] border-2 border-[#d4af37] rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-[#5c0f0f] via-[#7f1d1d] to-[#5c0f0f] px-6 py-6 text-center border-b-2 border-[#d4af37]">
          <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-[#d4af37]/20 border border-[#d4af37] flex items-center justify-center text-[#ffd700] shadow-inner">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-bold tracking-wide text-[#ffd700] uppercase">
            Huyền Học Thái Ất
          </h1>
          <p className="text-xs text-amber-100/85 mt-1">
            Vui lòng nhập mật mã truy cập hệ thống (chỉ cần nhập 1 lần)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label
              htmlFor="app-passcode"
              className="block text-xs font-bold uppercase tracking-wider text-amber-900 mb-2"
            >
              Mật mã bảo mật
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-amber-700">
                <KeyRound className="w-4 h-4" />
              </div>
              <input
                id="app-passcode"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Nhập mật mã..."
                autoFocus
                autoComplete="current-password"
                className="w-full pl-10 pr-11 py-3 rounded-xl border border-amber-300 bg-white text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-amber-800"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#7f1d1d] to-[#991b1b] hover:from-[#991b1b] hover:to-[#b91c1c] text-[#ffd700] font-bold text-sm uppercase tracking-wider shadow-md hover:shadow-lg border border-[#d4af37]/60 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Mở Khóa Ứng Dụng</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AccessGate;

