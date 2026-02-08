'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FiUpload, FiLink, FiHome, FiAlertTriangle, FiLogOut } from 'react-icons/fi';


interface NavItem {
  icon: React.ReactNode;
  href: string;
  label: string;
  showBadge?: boolean;
}

export default function Sidebar() {
  const pathname = usePathname();
  const [hasActiveAlerts, setHasActiveAlerts] = useState(false);

  // Verificar se há alertas ativos
  useEffect(() => {
    async function checkAlerts() {
      try {
        const response = await fetch('/api/transformers');
        if (response.ok) {
          const data = await response.json();
          const alertCount = data.stats?.withAlerts || 0;
          setHasActiveAlerts(alertCount > 0);
        }
      } catch (error) {
        console.error('Erro ao verificar alertas:', error);
      }
    }
    
    checkAlerts();
    // Verificar alertas a cada 30 segundos
    const interval = setInterval(checkAlerts, 30000);
    return () => clearInterval(interval);
  }, []);

  const navItems: NavItem[] = [
    { icon: <FiHome size={32} color="#FFF8EB" />, href: '/', label: 'Home' },
    { 
      icon: <FiAlertTriangle size={32} color="#FFF8EB" className={hasActiveAlerts ? 'animate-pulse' : ''} />, 
      href: '/alertas', 
      label: 'Alertas',
      showBadge: hasActiveAlerts 
    },
    { icon: <FiUpload size={32} color="#FFF8EB" />, href: '/atualizacao', label: 'Atualização' },
    { icon: <FiLink size={32} color="#FFF8EB" />, href: '/vincular', label: 'Vincular Dispositivos' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-4 top-4 flex-col items-center gap-5 bg-[#ff6200] rounded-[24px] w-[100px] lg:w-[110px] h-[calc(100vh-32px)] py-6 px-3 z-50 shadow-lg">
        {/* Logo */}
        <div className="flex flex-col items-center mb-3">
          <div className="w-16 h-16 rounded-full bg-[#fff8eb] flex items-center justify-center mb-2 p-2 overflow-hidden">
            <img src="/termosense_logo.png" alt="TermoSense Logo" className="w-full h-full object-contain" />
          </div>
          <span className="text-[#fff8eb] text-[12px] lg:text-[13px] font-bold font-[Poppins] leading-tight text-center whitespace-nowrap">
            TermoSense
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col items-center gap-4 flex-1">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={index}
                href={item.href}
                className={`relative flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 rounded-xl transition-all duration-200 ${
                  isActive ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
                title={item.label}
              >
                {item.icon}
                {item.showBadge && (
                  <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
                )}
                {item.showBadge && (
                  <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Exit button at bottom */}
        <Link
          href="/login"
          className="flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 rounded-xl hover:bg-white/10 transition-all duration-200"
          title="Sair"
        >
          <FiLogOut size={32} color="#FFF8EB" />
        </Link>
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 bg-[#ff6200] h-20 flex items-center justify-between px-4 z-50 shadow-lg">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#fff8eb] flex items-center justify-center p-2 overflow-hidden">
            <img src="/termosense_logo.png" alt="TermoSense Logo" className="w-full h-full object-contain" />
          </div>
          <span className="text-[#fff8eb] text-[18px] font-bold font-[Poppins]">
            TermoSense
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-2">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={index}
                href={item.href}
                className={`relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200 ${
                  isActive ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
                title={item.label}
              >
                <div className="scale-75">{item.icon}</div>
                {item.showBadge && (
                  <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
                )}
                {item.showBadge && (
                  <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full" />
                )}
              </Link>
            );
          })}
          <Link
            href="/login"
            className="flex items-center justify-center w-12 h-12 rounded-xl hover:bg-white/10 transition-all duration-200"
            title="Sair"
          >
            <div className="scale-75"><FiLogOut size={32} color="#FFF8EB" /></div>
          </Link>
        </nav>
      </header>
    </>
  );
}
