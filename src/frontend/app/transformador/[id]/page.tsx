'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Sidebar from '../../components/Sidebar';

const ArrowLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="#697077" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Types for transformer data
interface TemperatureReading {
  id: string;
  sample_time: number;
  temperature: number;
}

interface TransformerData {
  id: string;
  name: string;
  address: string;
  temperature: number;
  lastUpdate: string;
  location?: {
    lat: number;
    lng: number;
  };
}

interface ChartDataPoint {
  time: string;
  temp: number;
}

interface ChartDataPointWithTimestamp extends ChartDataPoint {
  timestamp: number;
}

function getStatus(temperature: number): 'critical' | 'severe' | 'adequate' {
  if (temperature >= 65) return 'critical';
  if (temperature >= 50) return 'severe';
  return 'adequate';
}

function getStatusColor(status: 'critical' | 'severe' | 'adequate'): string {
  switch (status) {
    case 'critical':
      return '#d11919';
    case 'severe':
      return '#ff9800';
    case 'adequate':
      return '#56d250';
    default:
      return '#ff6200';
  }
}

// Temperature threshold lines
const TEMPERATURE_THRESHOLDS = {
  critical: { value: 65, color: '#d11919', label: 'Crítico' },
  severe: { value: 50, color: '#ff9800', label: 'Precário' },
};

// Simple Line Chart Component with temperature threshold lines and custom tooltip
function LineChart({ data }: { data: ChartDataPoint[] }) {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; temp: number; time: string } | null>(null);

  if (data.length === 0) {
    return (
      <div className="w-full h-[480px] flex items-center justify-center text-gray-500">
        Sem dados disponíveis
      </div>
    );
  }

  const temps = data.map(d => d.temp);
  const dataMax = Math.max(...temps);
  const dataMin = Math.min(...temps);
  
  // Determine chart Y range - include threshold lines if within reasonable range
  const maxTemp = Math.max(dataMax + 10, TEMPERATURE_THRESHOLDS.critical.value + 15, 80);
  const minTemp = Math.min(dataMin - 10, 0);
  
  // Larger chart dimensions for better visibility
  const chartHeight = 480;
  const chartWidth = 800;
  const padding = { top: 20, right: 50, bottom: 80, left: 60 };
  
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  // Calculate Y position helper
  const getY = (temp: number) => {
    return padding.top + ((maxTemp - temp) / (maxTemp - minTemp)) * innerHeight;
  };

  // Generate points for the line
  const points = data.map((d, i) => {
    const x = padding.left + (i * innerWidth) / Math.max(data.length - 1, 1);
    const y = getY(d.temp);
    return { x, y, ...d };
  });

  const pathD = points.reduce((acc, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`;
    return `${acc} L ${point.x} ${point.y}`;
  }, '');

  // Generate Y-axis labels dynamically
  const yAxisStep = Math.ceil((maxTemp - minTemp) / 5 / 10) * 10;
  const yAxisLabels: number[] = [];
  for (let temp = Math.floor(minTemp / yAxisStep) * yAxisStep; temp <= maxTemp; temp += yAxisStep) {
    if (temp >= minTemp && temp <= maxTemp) {
      yAxisLabels.push(temp);
    }
  }

  // X-axis labels - show more labels since we have rotation (max 10 labels)
  const maxLabels = 10;
  const xLabelStep = Math.max(1, Math.floor(data.length / maxLabels));
  const xLabelsWithIndex = data
    .map((d, i) => ({ ...d, index: i }))
    .filter((_, i) => i % xLabelStep === 0 || i === data.length - 1);

  return (
    <div className="w-full">
      {/* Legend above chart - organized in grid */}
      {/* Legenda removida conforme solicitado */}
      <svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="xMidYMid meet" className="overflow-visible">
        {/* Horizontal grid lines */}
        {yAxisLabels.map((temp) => {
          const y = getY(temp);
          return (
            <g key={`grid-${temp}`}>
              <line 
                x1={padding.left} 
                y1={y} 
                x2={chartWidth - padding.right} 
                y2={y} 
                stroke="#e5e7eb" 
                strokeWidth="1" 
                strokeDasharray="4,4"
              />
              <text 
                x={padding.left - 12} 
                y={y} 
                textAnchor="end" 
                className="text-[13px] fill-[#424242] font-medium" 
                alignmentBaseline="middle"
              >
                {temp}°C
              </text>
            </g>
          );
        })}

        {/* Vertical grid lines for time reference */}
        {xLabelsWithIndex.map((point) => {
          const x = padding.left + (point.index * innerWidth) / Math.max(data.length - 1, 1);
          return (
            <line 
              key={`vgrid-${point.index}`}
              x1={x} 
              y1={padding.top} 
              x2={x} 
              y2={chartHeight - padding.bottom} 
              stroke="#f0f0f0" 
              strokeWidth="1"
            />
          );
        })}

        {/* Temperature threshold lines */}
        <g>
          {/* Critical threshold line (65°C) */}
          <line 
            x1={padding.left} 
            y1={getY(TEMPERATURE_THRESHOLDS.critical.value)} 
            x2={chartWidth - padding.right} 
            y2={getY(TEMPERATURE_THRESHOLDS.critical.value)} 
            stroke={TEMPERATURE_THRESHOLDS.critical.color} 
            strokeWidth="2" 
            strokeDasharray="8,4"
          />
          <text 
            x={chartWidth - padding.right + 8} 
            y={getY(TEMPERATURE_THRESHOLDS.critical.value)} 
            className="text-[12px] font-bold" 
            fill={TEMPERATURE_THRESHOLDS.critical.color}
            alignmentBaseline="middle"
          >
            {TEMPERATURE_THRESHOLDS.critical.value}°C
          </text>
          
          {/* Severe threshold line (50°C) */}
          <line 
            x1={padding.left} 
            y1={getY(TEMPERATURE_THRESHOLDS.severe.value)} 
            x2={chartWidth - padding.right} 
            y2={getY(TEMPERATURE_THRESHOLDS.severe.value)} 
            stroke={TEMPERATURE_THRESHOLDS.severe.color} 
            strokeWidth="2" 
            strokeDasharray="8,4"
          />
          <text 
            x={chartWidth - padding.right + 8} 
            y={getY(TEMPERATURE_THRESHOLDS.severe.value)} 
            className="text-[12px] font-bold" 
            fill={TEMPERATURE_THRESHOLDS.severe.color}
            alignmentBaseline="middle"
          >
            {TEMPERATURE_THRESHOLDS.severe.value}°C
          </text>
        </g>

        {/* X-axis labels - rotated for better readability */}
        {xLabelsWithIndex.map((point) => {
          const x = padding.left + (point.index * innerWidth) / Math.max(data.length - 1, 1);
          return (
            <g key={`x-${point.index}`} transform={`translate(${x}, ${chartHeight - padding.bottom + 12})`}>
              <text 
                transform="rotate(-45)" 
                textAnchor="end" 
                className="text-[12px] fill-[#424242] font-medium"
              >
                {point.time}
              </text>
            </g>
          );
        })}

        {/* Chart border */}
        <rect 
          x={padding.left} 
          y={padding.top} 
          width={innerWidth} 
          height={innerHeight} 
          fill="none" 
          stroke="#d1d5db" 
          strokeWidth="1"
        />

        {/* Data line */}
        <path d={pathD} fill="none" stroke="#ff6200" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Data points with hover */}
        {points.map((point, i) => (
          <g key={`point-${i}`}>
            <circle 
              cx={point.x} 
              cy={point.y} 
              r="5" 
              fill="white" 
              stroke="#ff6200" 
              strokeWidth="2.5" 
            />
            {/* Invisible larger circle for better hover target */}
            <circle 
              cx={point.x} 
              cy={point.y} 
              r="15" 
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setTooltip({ x: point.x, y: point.y, temp: point.temp, time: point.time })}
              onMouseLeave={() => setTooltip(null)}
            />
          </g>
        ))}

        {/* Custom Tooltip */}
        {tooltip && (
          <g>
            {/* Tooltip background */}
            <rect
              x={tooltip.x - 60}
              y={tooltip.y - 55}
              width="120"
              height="45"
              rx="8"
              fill="#21272a"
              opacity="0.95"
            />
            {/* Tooltip arrow */}
            <polygon
              points={`${tooltip.x - 8},${tooltip.y - 10} ${tooltip.x + 8},${tooltip.y - 10} ${tooltip.x},${tooltip.y - 2}`}
              fill="#21272a"
              opacity="0.95"
            />
            {/* Temperature text */}
            <text
              x={tooltip.x}
              y={tooltip.y - 35}
              textAnchor="middle"
              className="text-[16px] font-bold"
              fill="#ff6200"
            >
              {tooltip.temp}°C
            </text>
            {/* Time text */}
            <text
              x={tooltip.x}
              y={tooltip.y - 18}
              textAnchor="middle"
              className="text-[12px]"
              fill="#ffffff"
            >
              {tooltip.time}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

export default function TransformerDetailPage() {
  const params = useParams();
  const transformerId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [transformer, setTransformer] = useState<TransformerData | null>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [recentReadings, setRecentReadings] = useState<ChartDataPoint[]>([]); // Always shows latest readings
  
  // Custom datetime range states (datetime-local format: YYYY-MM-DDTHH:mm)
  const [startDateTime, setStartDateTime] = useState<string>('');
  const [endDateTime, setEndDateTime] = useState<string>('');
  const [dateTimeError, setDateTimeError] = useState<string | null>(null);

  // Initialize default datetime range (last 24 hours)
  useEffect(() => {
    const now = new Date();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    
    // Format for datetime-local input (YYYY-MM-DDTHH:mm)
    const formatForInput = (date: Date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      return `${year}-${month}-${day}T${hours}:${minutes}`;
    };
    
    setStartDateTime(formatForInput(yesterday));
    setEndDateTime(formatForInput(now));
  }, []);

  // Get max datetime allowed (now) and min datetime allowed (7 days ago)
  const getMaxDateTime = () => {
    const now = new Date();
    return now.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
  };
  
  const getMinDateTime = () => {
    const minDate = new Date();
    minDate.setDate(minDate.getDate() - 7);
    return minDate.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
  };

  // Validate datetime range
  const validateDateTimeRange = (start: string, end: string): string | null => {
    if (!start || !end) return null; // Allow empty during initialization
    
    const startDate = new Date(start);
    const endDate = new Date(end);
    const now = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    if (startDate < sevenDaysAgo) {
      return 'Data inicial não pode ser anterior a 7 dias';
    }
    
    if (endDate > now) {
      return 'Data final não pode ser no futuro';
    }
    
    if (startDate >= endDate) {
      return 'Data inicial deve ser anterior à data final';
    }
    
    return null;
  };

  // Handle start datetime change
  const handleStartDateTimeChange = (value: string) => {
    setStartDateTime(value);
    const error = validateDateTimeRange(value, endDateTime);
    setDateTimeError(error);
  };

  // Handle end datetime change
  const handleEndDateTimeChange = (value: string) => {
    setEndDateTime(value);
    const error = validateDateTimeRange(startDateTime, value);
    setDateTimeError(error);
  };

  // Helper function to format date for API
  const formatDateForAPI = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  // Function to refresh transformer basic info (temperature, status, etc.)
  const refreshTransformerInfo = useCallback(async () => {
    try {
      const mainResponse = await fetch('/api/transformers');
      if (!mainResponse.ok) return;
      const mainData = await mainResponse.json();
      const transformerInfo = mainData.transformers.find((t: TransformerData) => t.id === transformerId);
      
      if (transformerInfo) {
        setTransformer(transformerInfo);
      }
    } catch (err) {
      console.error('Error refreshing transformer info:', err);
    }
  }, [transformerId]);

  useEffect(() => {
    async function fetchTransformerData() {
      try {
        setLoading(true);
        
        // Fetch transformer basic info from main API
        const mainResponse = await fetch('/api/transformers');
        if (!mainResponse.ok) throw new Error('Failed to fetch transformers');
        const mainData = await mainResponse.json();
        const transformerInfo = mainData.transformers.find((t: TransformerData) => t.id === transformerId);
        
        if (!transformerInfo) throw new Error('Transformer not found');
        setTransformer(transformerInfo);

        await fetchChartData();
      } catch (err) {
        console.error('Error fetching transformer data:', err);
        setError(err instanceof Error ? err.message : 'Erro ao carregar dados');
      } finally {
        setLoading(false);
      }
    }

    async function fetchChartData() {
      try {
        // Skip if datetime range is not set or invalid
        if (!startDateTime || !endDateTime || dateTimeError) {
          return;
        }

        // Calculate time range from datetime inputs
        const start = new Date(startDateTime);
        const end = new Date(endDateTime);
        const startTimeParam = formatDateForAPI(start);
        const endTimeParam = formatDateForAPI(end);

        // Fetch temperature history with time range parameters for CHART
        const chartResponse = await fetch(
          `/api/transformers/${transformerId}?start_time=${startTimeParam}&end_time=${endTimeParam}`
        );
        if (!chartResponse.ok) {
          const errorData = await chartResponse.json().catch(() => ({ error: 'Unknown error' }));
          console.error('API Error:', errorData);
          return;
        }
        const chartDetailData = await chartResponse.json();
        
        console.log('Chart data received:', chartDetailData);

        // Process data for CHART (filtered by period)
        if (chartDetailData.data && chartDetailData.data.length > 0) {
          console.log('Processing chart data, count:', chartDetailData.data.length);
          
          // Determine time format and aggregation based on actual time range
          // Calculate the difference in hours between start and end
          const start = new Date(startDateTime);
          const end = new Date(endDateTime);
          const diffHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
          const isHourlyPeriod = diffHours <= 48; // Show hourly if 48 hours or less
          
          if (isHourlyPeriod) {
            // For hourly views, show individual readings with time
            // Include seconds for periods <= 6 hours for more precision
            const includeSeconds = diffHours <= 6;
            const hourlyData = chartDetailData.data
              .map((reading: TemperatureReading) => ({
                time: new Date(reading.sample_time * 1000).toLocaleTimeString('pt-BR', { 
                  timeZone: 'America/Sao_Paulo',
                  hour: '2-digit', 
                  minute: '2-digit',
                  ...(includeSeconds && { second: '2-digit' })
                }),
                temp: Math.round(reading.temperature),
                timestamp: reading.sample_time,
              }))
              .sort((a: ChartDataPointWithTimestamp, b: ChartDataPointWithTimestamp) => a.timestamp - b.timestamp);

            // For chart, sample data to avoid overcrowding (max 24 points)
            const samplingRate = Math.ceil(hourlyData.length / 24);
            const sampledChartData = hourlyData.filter((_: ChartDataPointWithTimestamp, index: number) => index % samplingRate === 0);
            
            console.log('Hourly data:', hourlyData.length, 'readings, sampled to', sampledChartData.length);
            setChartData(sampledChartData);
          } else {
            // For daily views (7d, 30d), aggregate by day
            const dailyAggregates: { [key: string]: { sum: number; count: number; timestamp: number } } = {};
            
            chartDetailData.data.forEach((reading: TemperatureReading) => {
              const date = new Date(reading.sample_time * 1000);
              const dayKey = date.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit' });
              
              if (!dailyAggregates[dayKey]) {
                dailyAggregates[dayKey] = { sum: 0, count: 0, timestamp: reading.sample_time };
              }
              dailyAggregates[dayKey].sum += reading.temperature;
              dailyAggregates[dayKey].count += 1;
            });

            // Sort by timestamp and create chart data
            const dailyData = Object.entries(dailyAggregates)
              .sort((a, b) => a[1].timestamp - b[1].timestamp)
              .map(([day, data]) => ({
                time: day,
                temp: Math.round(data.sum / data.count),
              }));

            console.log('Daily aggregated data:', dailyData.length, 'days');
            setChartData(dailyData);
          }
        } else {
          console.log('No chart data available');
          setChartData([]);
        }
      } catch (err) {
        console.error('Error fetching chart data:', err);
      }
    }

    fetchTransformerData();
    
    // Set up polling intervals for real-time updates (every 30 seconds)
    const chartInterval = setInterval(fetchChartData, 30000);
    const transformerInterval = setInterval(refreshTransformerInfo, 30000);
    
    return () => {
      clearInterval(chartInterval);
      clearInterval(transformerInterval);
    };
  }, [transformerId, startDateTime, endDateTime, dateTimeError, refreshTransformerInfo]);

  // Separate effect for fetching RECENT READINGS (always last 24h, independent of chart filter)
  useEffect(() => {
    async function fetchRecentReadings() {
      try {
        // Always fetch last 24 hours for recent readings table
        const end = new Date();
        const start = new Date();
        start.setHours(start.getHours() - 24);
        
        const startTimeParam = formatDateForAPI(start);
        const endTimeParam = formatDateForAPI(end);

        const recentResponse = await fetch(
          `/api/transformers/${transformerId}?start_time=${startTimeParam}&end_time=${endTimeParam}`
        );
        
        if (!recentResponse.ok) return;
        
        const recentData = await recentResponse.json();
        
        if (recentData.data && recentData.data.length > 0) {
          // Process recent readings - always show time format with seconds, sorted newest first
          const readings = recentData.data
            .map((reading: TemperatureReading) => ({
              time: new Date(reading.sample_time * 1000).toLocaleTimeString('pt-BR', { 
                timeZone: 'America/Sao_Paulo',
                hour: '2-digit', 
                minute: '2-digit',
                second: '2-digit'
              }),
              temp: Number(reading.temperature.toFixed(2)),
              timestamp: reading.sample_time,
            }))
            .sort((a: ChartDataPointWithTimestamp, b: ChartDataPointWithTimestamp) => b.timestamp - a.timestamp) // Newest first
            .slice(0, 20); // Show last 20 readings
          
          setRecentReadings(readings);
        } else {
          setRecentReadings([]);
        }
      } catch (err) {
        console.error('Error fetching recent readings:', err);
      }
    }

    fetchRecentReadings();
    
    // Set up polling interval for real-time updates (every 30 seconds)
    const interval = setInterval(fetchRecentReadings, 30000);
    
    return () => clearInterval(interval);
  }, [transformerId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fff8eb] flex items-center justify-center">
        <p className="text-[18px] text-gray-500">Carregando dados do transformador...</p>
      </div>
    );
  }

  if (error || !transformer) {
    return (
      <div className="min-h-screen bg-[#fff8eb] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[18px] text-red-500 mb-4">{error || 'Transformador não encontrado'}</p>
          <Link href="/" className="text-[#ff6200] hover:underline">
            ← Voltar ao Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const status = getStatus(transformer.temperature);
  const statusColor = getStatusColor(status);

  return (
    <div className="min-h-screen bg-[#fff8eb]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="lg:ml-[130px] min-h-screen p-4 lg:p-5 pt-24 lg:pt-5">
        <div className="max-w-[1400px] mx-auto">
          {/* Back Button */}
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-[#697077] hover:text-[#424242] mb-4 transition-colors"
          >
            <ArrowLeftIcon />
            <span className="text-[14px] font-medium">Voltar ao Dashboard</span>
          </Link>

          {/* Header Card - Structured layout */}
          <div className="rounded-[20px] p-5 mb-6 shadow-sm" style={{ backgroundColor: statusColor }}>
            {/* Linha 1: Assinatura + ID (esquerda), Temperatura (direita) */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-[32px] md:text-[36px] font-bold text-white leading-tight">{transformer.name}</span>
                <span className="text-[18px] font-semibold text-white/80">ID: {transformer.id}</span>
              </div>
              <span className="text-[32px] md:text-[36px] font-bold text-white leading-tight">{Number(transformer.temperature).toFixed(2)}°C</span>
            </div>
            {/* Linha 2: Endereço + lat/lng (esquerda), Última leitura (direita) */}
            <div className="flex justify-between items-center mt-2">
              <span className="text-[15px] text-white/90">
                {transformer.address}
                {transformer.location?.lat !== undefined && transformer.location?.lng !== undefined && (
                  <span className="ml-2 text-white/70">Lat: {transformer.location.lat} | Lng: {transformer.location.lng}</span>
                )}
              </span>
              <span className="text-[15px] text-white/90">
                {transformer.lastUpdate && transformer.lastUpdate.includes('às')
                  ? `Última leitura dia ${transformer.lastUpdate.replace(' às ', ' às ')}`
                  : `Última leitura: ${transformer.lastUpdate}`}
              </span>
            </div>
          </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Chart Section - Takes 8 columns on XL screens for more space */}
          <div className="xl:col-span-8">
            <div className="bg-white rounded-[20px] p-6 shadow-sm h-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 items-end">
                <div className="col-span-1">
                  <h2 className="text-[18px] md:text-[20px] font-bold text-[#21272a]">Histórico de Temperatura</h2>
                  <p className="text-[11px] text-[#697077] mt-2">Máximo: últimos 7 dias</p>
                </div>
                <div className="col-span-2 grid grid-cols-2 gap-4 items-end">
                  <div>
                    <label className="text-[12px] text-[#697077] block mb-1">Data e hora inicial do período</label>
                    <input
                      type="datetime-local"
                      value={startDateTime}
                      onChange={(e) => handleStartDateTimeChange(e.target.value)}
                      min={getMinDateTime()}
                      max={endDateTime || getMaxDateTime()}
                      className="w-full px-3 py-2 border border-gray-200 rounded-[10px] text-[14px] focus:outline-none focus:border-[#ff6200] focus:ring-1 focus:ring-[#ff6200] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[12px] text-[#697077] block mb-1">Data e hora final do período</label>
                    <input
                      type="datetime-local"
                      value={endDateTime}
                      onChange={(e) => handleEndDateTimeChange(e.target.value)}
                      min={startDateTime || getMinDateTime()}
                      max={getMaxDateTime()}
                      className="w-full px-3 py-2 border border-gray-200 rounded-[10px] text-[14px] focus:outline-none focus:border-[#ff6200] focus:ring-1 focus:ring-[#ff6200] transition-colors"
                    />
                  </div>
                </div>
              </div>
              {/* Mensagem de erro abaixo dos filtros, alinhada à direita, espaço fixo */}
              <div className="flex justify-end w-full min-h-[20px]">
                {dateTimeError && (
                  <span className="text-[13px] text-red-500 mt-1">{dateTimeError}</span>
                )}
              </div>
              <div className="overflow-x-auto">
                {/* Removida a legenda do gráfico */}
                <LineChart data={chartData} />
              </div>
            </div>
          </div>

          {/* Recent Readings Section - Takes 4 columns on XL screens */}
          <div className="xl:col-span-4">
            <div className="bg-white rounded-[20px] p-6 shadow-sm h-full">
              <h3 className="text-[18px] md:text-[20px] font-bold text-[#21272a] mb-4">Leituras Recentes</h3>
              <div className="bg-white border border-gray-100 rounded-[15px] overflow-hidden">
                <div className="grid grid-cols-2" style={{ backgroundColor: statusColor }}>
                  <div className="text-white text-center py-3 text-[14px] font-medium">
                    Horário
                  </div>
                  <div className="text-white text-center py-3 text-[14px] font-medium">
                    Temperatura
                  </div>
                </div>
                <div className="max-h-[500px] overflow-y-auto">
                  {recentReadings.length > 0 ? (
                    recentReadings.map((entry, index) => (
                      <div 
                        key={index} 
                        className={`grid grid-cols-2 border-b border-gray-100 last:border-b-0 ${
                          index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                        }`}
                      >
                        <div className="text-center py-3 text-[14px] text-[#424242]">{entry.time}</div>
                        <div className="text-center py-3 text-[14px] font-medium text-[#424242]">{entry.temp.toFixed(2)}°C</div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-gray-500">
                      <p className="text-[14px]">Sem leituras disponíveis</p>
                    </div>
                  )}
                </div>
              </div>
              
              {recentReadings.length > 0 && (
                <p className="text-[12px] text-gray-500 mt-3 text-center">
                  Exibindo as {recentReadings.length} leituras mais recentes (últimas 24h)
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Back link removed - already have back button at top */}
        </div>
      </main>
    </div>
  );
}
