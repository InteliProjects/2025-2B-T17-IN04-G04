'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sidebar } from "../components";

const AlertIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 9V13M12 17H12.01M10.29 3.86L1.82 18C1.64 18.3 1.55 18.64 1.55 19C1.55 19.36 1.64 19.7 1.82 20C2 20.3 2.26 20.56 2.56 20.74C2.86 20.92 3.2 21.01 3.56 21.01H20.44C20.8 21.01 21.14 20.92 21.44 20.74C21.74 20.56 22 20.3 22.18 20C22.36 19.7 22.45 19.36 22.45 19C22.45 18.64 22.36 18.3 22.18 18L13.71 3.86C13.53 3.56 13.27 3.32 12.97 3.14C12.67 2.96 12.33 2.87 12 2.87C11.67 2.87 11.33 2.96 11.03 3.14C10.73 3.32 10.47 3.56 10.29 3.86Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ThermometerIcon = ({ color }: { color: string }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 14.76V3.5C14 2.83696 13.7366 2.20107 13.2678 1.73223C12.7989 1.26339 12.163 1 11.5 1C10.837 1 10.2011 1.26339 9.73223 1.73223C9.26339 2.20107 9 2.83696 9 3.5V14.76C8.09769 15.3109 7.40679 16.1372 7.02178 17.1152C6.63677 18.0931 6.57728 19.1695 6.85217 20.1851C7.12707 21.2008 7.72187 22.1002 8.55259 22.7485C9.38331 23.3967 10.4044 23.7574 11.46 23.7765C12.5156 23.7956 13.5494 23.4719 14.4036 22.8536C15.2577 22.2353 15.8852 21.3573 16.1969 20.3516C16.5086 19.3459 16.4879 18.2676 16.1383 17.2751C15.7886 16.2826 15.1289 15.4303 14.252 14.846" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LocationIcon = () => (
  <svg width="18" height="18" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8.5 9.5625C9.67259 9.5625 10.625 8.61009 10.625 7.4375C10.625 6.26491 9.67259 5.3125 8.5 5.3125C7.32741 5.3125 6.375 6.26491 6.375 7.4375C6.375 8.61009 7.32741 9.5625 8.5 9.5625Z" stroke="#697077" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8.5 1.0625C6.80838 1.0625 5.18586 1.73482 3.98966 2.93101C2.79347 4.12721 2.12115 5.74973 2.12115 7.4375C2.12115 8.93458 2.47802 9.90469 3.1875 10.625L8.5 15.9375L13.8125 10.625C14.522 9.90469 14.8789 8.93458 14.8789 7.4375C14.8789 5.74973 14.2065 4.12721 13.0103 2.93101C11.8141 1.73482 10.1916 1.0625 8.5 1.0625Z" stroke="#697077" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Tipos para a nova API de alertas
interface AlertData {
  id: string;
  signature: string;
  address: string;
  city: string;
  temperature: number;
  sampleTime: string;
  createdAt: string;
  location: {
    lat: number;
    lng: number;
  };
}

interface WarningData {
  id: string;
  signature: string;
  address: string;
  city: string;
  warningPoints: number;
  location: {
    lat: number;
    lng: number;
  };
}

interface AlertsApiResponse {
  alerts: AlertData[];
  warnings: WarningData[];
  stats: {
    totalAlerts: number;
    totalWarnings: number;
    total: number;
  };
}

type AlertFilter = 'all' | 'critical' | 'warnings';

export default function AlertasPage() {
  const [alerts, setAlerts] = useState<AlertData[]>([]);
  const [warnings, setWarnings] = useState<WarningData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<AlertFilter>('all');
  const [stats, setStats] = useState({ totalAlerts: 0, totalWarnings: 0 });

  useEffect(() => {
    async function fetchAlerts() {
      try {
        setLoading(true);
        const response = await fetch("/api/alerts");
        if (!response.ok) {
          throw new Error("Failed to fetch alerts");
        }
        const data: AlertsApiResponse = await response.json();
        console.log(data);
        setAlerts(data.alerts);
        setWarnings(data.warnings);
        setStats({
          totalAlerts: data.stats.totalAlerts,
          totalWarnings: data.stats.totalWarnings,
        });
      } catch (err) {
        console.error("Error fetching alerts:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Erro ao carregar alertas"
        );
      } finally {
        setLoading(false);
      }
    }
    fetchAlerts();
    
    // Auto-refresh a cada 30 segundos
    const interval = setInterval(fetchAlerts, 30000);
    return () => clearInterval(interval);
  }, []);

  const totalAlerts = stats.totalAlerts + stats.totalWarnings;

  return (
    <div className="min-h-screen bg-[#fff8eb]">
      <Sidebar />

      <main className="ml-[120px] lg:ml-[130px] min-h-screen p-4 lg:p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className={`text-[#d11919] ${totalAlerts > 0 ? 'animate-pulse' : ''}`}>
              <AlertIcon size={32} />
            </div>
            <h1 className="text-[28px] lg:text-[32px] font-bold text-[#424242]">
              Central de Alertas
            </h1>
          </div>
          <p className="text-[#697077] text-[16px]">
            Monitoramento de transformadores com temperaturas críticas
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-[20px] p-5 shadow-sm border-l-4 border-[#d11919]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#697077] text-[14px] mb-1">Alertas Críticos</p>
                <p className="text-[32px] font-bold text-[#d11919]">{stats.totalAlerts}</p>
                <p className="text-[12px] text-[#697077]">Temperatura &gt; 80°C</p>
              </div>
              <div className={`p-3 rounded-full bg-red-100 ${stats.totalAlerts > 0 ? 'animate-pulse' : ''}`}>
                <ThermometerIcon color="#d11919" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[20px] p-5 shadow-sm border-l-4 border-[#ff9800]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#697077] text-[14px] mb-1">Avisos</p>
                <p className="text-[32px] font-bold text-[#ff9800]">{stats.totalWarnings}</p>
                <p className="text-[12px] text-[#697077]">Pontos de Alerta ≥ 5</p>
              </div>
              <div className="p-3 rounded-full bg-yellow-100">
                <AlertIcon size={28} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[20px] p-5 shadow-sm border-l-4 border-[#ff6200]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#697077] text-[14px] mb-1">Total de Alertas</p>
                <p className="text-[32px] font-bold text-[#ff6200]">{totalAlerts}</p>
                <p className="text-[12px] text-[#697077]">Requerem atenção</p>
              </div>
              <div className="p-3 rounded-full bg-orange-100">
                <AlertIcon size={28} />
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-[14px] font-medium transition-all ${
              filter === 'all'
                ? 'bg-[#ff6200] text-white'
                : 'bg-white text-[#697077] hover:bg-gray-100'
            }`}
          >
            Todos ({totalAlerts})
          </button>
          <button
            onClick={() => setFilter('critical')}
            className={`px-4 py-2 rounded-full text-[14px] font-medium transition-all ${
              filter === 'critical'
                ? 'bg-[#d11919] text-white'
                : 'bg-white text-[#697077] hover:bg-gray-100'
            }`}
          >
            Críticos ({stats.totalAlerts})
          </button>
          <button
            onClick={() => setFilter('warnings')}
            className={`px-4 py-2 rounded-full text-[14px] font-medium transition-all ${
              filter === 'warnings'
                ? 'bg-[#ff9800] text-white'
                : 'bg-white text-[#697077] hover:bg-gray-100'
            }`}
          >
            Avisos ({stats.totalWarnings})
          </button>
        </div>

        {/* Alerts List */}
        <div className="bg-white rounded-[20px] p-5 shadow-sm">
          <h2 className="text-[20px] font-bold text-[#424242] mb-4">
            Transformadores em Alerta
          </h2>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#ff6200]"></div>
              <span className="ml-3 text-[#697077]">Carregando alertas...</span>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500">{error}</p>
            </div>
          ) : (
            (filter === 'critical' && alerts.length === 0) ||
            (filter === 'warnings' && warnings.length === 0) ||
            (filter === 'all' && alerts.length === 0 && warnings.length === 0)
          ) ? (
            <div className="text-center py-12">
              <div className="text-[#56d250] mb-4">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto">
                  <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-[#697077] text-[18px]">Nenhum alerta ativo</p>
              <p className="text-[#697077] text-[14px] mt-1">Todos os transformadores estão operando normalmente</p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Alertas Críticos */}
              {(filter === 'all' || filter === 'critical') && alerts.map((alert) => (
                <Link
                  key={`alert-${alert.id}`}
                  href={`/transformador/${alert.id}`}
                  className="flex items-center justify-between p-4 rounded-[16px] border-l-4 transition-all hover:shadow-md bg-red-50 border-[#d11919]"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-full bg-red-100 animate-pulse">
                      <ThermometerIcon color="#d11919" />
                    </div>
                    <div>
                      <h3 className="text-[18px] font-bold text-[#424242]">
                        {alert.signature}
                      </h3>
                      <div className="flex items-center gap-1.5 text-[#697077] text-[14px]">
                        <LocationIcon />
                        <span>{alert.address}, {alert.city}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="px-2 py-0.5 bg-[#d11919] text-white text-[12px] rounded-full">
                          CRÍTICO
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[24px] font-bold text-[#d11919]">
                      {alert.temperature}°C
                    </p>
                    <p className="text-[12px] text-[#697077]">
                      Emitido: {alert.sampleTime}
                    </p>
                  </div>
                </Link>
              ))}

              {/* Avisos (Warnings) */}
              {(filter === 'all' || filter === 'warnings') && warnings.map((warning) => (
                <Link
                  key={`warning-${warning.id}`}
                  href={`/transformador/${warning.id}`}
                  className="flex items-center justify-between p-4 rounded-[16px] border-l-4 transition-all hover:shadow-md bg-orange-50 border-[#ff9800]"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-full bg-yellow-100">
                      <AlertIcon size={28} />
                    </div>
                    <div>
                      <h3 className="text-[18px] font-bold text-[#424242]">
                        {warning.signature}
                      </h3>
                      <div className="flex items-center gap-1.5 text-[#697077] text-[14px]">
                        <LocationIcon />
                        <span>{warning.address}, {warning.city}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="px-2 py-0.5 bg-[#ff9800] text-white text-[12px] rounded-full">
                          AVISO
                        </span>
                        <span className="text-[12px] text-[#697077]">
                          {warning.warningPoints} pontos de alerta
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[18px] font-bold text-[#ff9800]">
                      ⚠️ Atenção
                    </p>
                    <p className="text-[12px] text-[#697077]">
                      Warning points: {warning.warningPoints}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
