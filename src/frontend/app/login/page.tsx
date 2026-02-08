'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const EyeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="#697077" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="12" r="3" stroke="#697077" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EyeOffIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.94 17.94C16.2306 19.243 14.1491 19.9649 12 20C5 20 1 12 1 12C2.24389 9.68192 3.96914 7.65663 6.06 6.06M9.9 4.24C10.5883 4.0789 11.2931 3.99836 12 4C19 4 23 12 23 12C22.393 13.1356 21.6691 14.2048 20.84 15.19M14.12 14.12C13.8454 14.4148 13.5141 14.6512 13.1462 14.8151C12.7782 14.9791 12.3809 15.0673 11.9781 15.0744C11.5753 15.0815 11.1752 15.0074 10.8016 14.8565C10.4281 14.7056 10.0887 14.4811 9.80385 14.1962C9.51897 13.9113 9.29439 13.572 9.14351 13.1984C8.99262 12.8249 8.91853 12.4247 8.92563 12.0219C8.93274 11.6191 9.02091 11.2219 9.18488 10.8539C9.34884 10.4859 9.58525 10.1547 9.88 9.88" stroke="#697077" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1 1L23 23" stroke="#697077" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login - replace with actual auth logic
    setTimeout(() => {
      setIsLoading(false);
      router.push('/');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#fff8eb] flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-[520px]">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-[36px] font-bold text-[#21272a] mb-2">
              Seja Bem Vindo(a)
            </h1>
            <p className="text-[16px] text-[#697077]">
              Por favor, faça login para continuar
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-[14px] font-medium text-[#21272a] mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@email.com"
                className="w-full h-[48px] px-4 bg-white border border-gray-200 rounded-[8px] text-[16px] text-[#21272a] placeholder:text-[#697077] focus:outline-none focus:ring-2 focus:ring-[#ff6200]/20 focus:border-[#ff6200] transition-all"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-[14px] font-medium text-[#21272a] mb-2">
                Senha
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Sua senha"
                  className="w-full h-[48px] px-4 pr-12 bg-white border border-gray-200 rounded-[8px] text-[16px] text-[#21272a] placeholder:text-[#697077] focus:outline-none focus:ring-2 focus:ring-[#ff6200]/20 focus:border-[#ff6200] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300 text-[#ff6200] focus:ring-[#ff6200]"
                />
                <span className="text-[14px] text-[#21272a]">Lembrar</span>
              </label>
              <a href="#" className="text-[14px] text-[#ff6200] hover:underline">
                Esqueceu a senha?
              </a>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-[48px] bg-[#ff6200] text-white text-[16px] font-medium rounded-[8px] hover:bg-[#e55a00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Entrando...' : 'Log In'}
            </button>
          </form>

          {/* Separator */}
          <div className="my-6 border-t border-gray-200" />

          {/* Sign up link */}
          <p className="text-center text-[14px] text-[#ff6200]">
            <a href="#" className="hover:underline">
              Não possui conta? Cadastre-se
            </a>
          </p>
        </div>
      </div>

      {/* Right side - Logo */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-[400px] h-[400px] flex items-center justify-center">
          <img 
            src="/termosense_logo.png" 
            alt="TermoSense Logo" 
            className="w-[350px] h-[350px] object-contain"
          />
        </div>
      </div>
    </div>
  );
}
