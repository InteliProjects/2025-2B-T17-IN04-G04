'use client';

import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import Fuse from "fuse.js";
import {
  Sidebar,
  FilterPanel,
  TransformerCard,
  StatusCard,
  DonutChart,
  Transformer,
} from "./components";

// Carregamento dinâmico do mapa (sem SSR)
const Map = dynamic(() => import("./components/Map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-100 rounded-[20px] flex items-center justify-center">
      <p className="text-gray-500 text-[18px]">Carregando mapa...</p>
    </div>
  ),
});

interface TransformersApiResponse {
  transformers: Transformer[];
  stats: {
    total: number;
    critical: number;
    severe: number;
    adequate: number;
    withWarnings: number;
    withAlerts: number;
  };
}

// Filter options
const cityOptions = [
  { value: "all", label: "Todas as cidades" },
  { value: "são paulo", label: "São Paulo" },
];

const severityOptions = [
  { value: "all", label: "Todos os status" },
  { value: "critical", label: "Crítico" },
  { value: "severe", label: "Precário" },
  { value: "adequate", label: "Adequado" },
];

export default function Dashboard() {
  const [transformers, setTransformers] = useState<Transformer[]>([]);
  const [filteredTransformers, setFilteredTransformers] = useState<Transformer[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    critical: 0,
    severe: 0,
    adequate: 0,
    withWarnings: 0,
    withAlerts: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    async function fetchTransformers() {
      try {
        setLoading(true);
        
        const response = await fetch("/api/transformers");
        if (!response.ok) {
          throw new Error("Failed to fetch transformers");
        }

        const data: TransformersApiResponse = await response.json();
        setTransformers(data.transformers);
        setFilteredTransformers(data.transformers);
        setStats(data.stats);
      } catch (err) {
        console.error("Error fetching transformers:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Erro ao carregar transformadores"
        );
      } finally {
        setLoading(false);
      }
    }
    fetchTransformers();
  }, []);

  // Configuração do Fuse.js para busca fuzzy inteligente
  const fuse = useMemo(() => {
    return new Fuse(transformers, {
      keys: [
        { name: 'id', weight: 0.3 },
        { name: 'name', weight: 0.3 },
        { name: 'address', weight: 0.4 },
      ],
      threshold: 0.4, // Permite erros de digitação (0 = exato, 1 = muito flexível)
      distance: 100, // Distância máxima para correspondência
      ignoreLocation: true, // Busca em qualquer posição do texto
      includeScore: true, // Incluir pontuação de relevância
      minMatchCharLength: 2, // Mínimo de caracteres para buscar
    });
  }, [transformers]);

  // Atualiza os filtros sempre que algum deles muda
  useEffect(() => {
    let filtered = transformers;
    
    // Filtro por cidade
    if (selectedCity !== 'all') {
      filtered = filtered.filter(t => 
        t.city.toLowerCase().includes(selectedCity.toLowerCase())
      );
    }
    
    if (selectedSeverity !== 'all') {
      filtered = filtered.filter(t => t.status === selectedSeverity);
    }
    
    // Busca fuzzy com Fuse.js
    if (searchQuery.trim() !== '') {
      const fuseResults = fuse.search(searchQuery);
      const fuzzyMatches = fuseResults.map(result => result.item);
      // Intersecção: mantém apenas os que passaram nos filtros anteriores
      filtered = filtered.filter(t => fuzzyMatches.some(match => match.id === t.id));
    }
    
    setFilteredTransformers(filtered);
  }, [transformers, selectedCity, selectedSeverity, searchQuery, fuse]);

  const chartData = [
    { label: "Crítico", value: stats.critical, color: "#d11919" },
    { label: "Precário", value: stats.severe, color: "#ff9800" },
    { label: "Adequado", value: stats.adequate, color: "#56d250" },
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCityChange = (city: string) => {
    setSelectedCity(city);
  };

  const handleSeverityChange = (severity: string) => {
    setSelectedSeverity(severity);
  };

  return (
    <div className="min-h-screen bg-[#fff8eb]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="ml-[120px] lg:ml-[130px] min-h-screen p-4 lg:p-5">

        {/* Main Content Grid - Pesquisa acima do mapa, widgets à direita */}
        <div className="flex flex-row gap-5 lg:gap-6 h-[calc(100vh-40px)] lg:h-[calc(100vh-48px)]">
          {/* Coluna esquerda: barra de pesquisa + mapa */}
          <div className="flex-1 min-w-0 h-full flex flex-col gap-4">
            {/* Barra de pesquisa em cima do mapa, ocupando toda largura */}
            <div className="w-full">
              <FilterPanel
                cities={cityOptions}
                severities={severityOptions}
                onCityChange={handleCityChange}
                onSeverityChange={handleSeverityChange}
                onSearch={handleSearch}
              />
            </div>
            {/* Mapa ocupa todo o restante */}
            <div className="relative bg-white rounded-[20px] flex-1 overflow-hidden shadow-sm">
              <Map
                markers={filteredTransformers
                  .filter((t) => t.location?.lat && t.location?.lng)
                  .map((t) => ({
                    id: t.id,
                    position: [t.location.lat, t.location.lng] as [number, number],
                    status: t.status,
                    name: t.name,
                    temperature: t.temperature,
                  }))}
              />
            </div>
          </div>

          {/* Coluna direita: gráfico de donut no topo, lista de transformadores abaixo */}
          <div className="w-full xl:w-[380px] 2xl:w-[420px] flex-shrink-0 flex flex-col gap-5 h-full">
            {/* Donut Chart no topo */}
            <div className="bg-white rounded-[20px] p-5 shadow-sm">
              <DonutChart
                data={chartData}
                title="Quantidade de transformadores por categoria"
                size={140}
              />
            </div>

            {/* Lista de transformadores */}
            <div className="bg-white rounded-[20px] p-5 flex-1 flex flex-col shadow-sm overflow-hidden min-h-0">
              <div className="flex items-center justify-between mb-4 flex-shrink-0">
                <h2 className="text-[20px] lg:text-[22px] font-bold text-[#424242]">
                  Transformadores
                </h2>
                <span className="text-[16px] lg:text-[18px] text-[#697077]">
                  {filteredTransformers.length} Identificados
                </span>
              </div>

              <div className="flex flex-col gap-3 overflow-y-auto flex-1 pr-1 min-h-0">
                {loading ? (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-gray-500">
                      Carregando transformadores...
                    </p>
                  </div>
                ) : error ? (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-red-500">{error}</p>
                  </div>
                ) : filteredTransformers.length === 0 ? (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-gray-500">
                      Nenhum transformador encontrado
                    </p>
                  </div>
                ) : (
                  filteredTransformers.map((transformer) => (
                    <TransformerCard
                      key={transformer.id}
                      transformer={transformer}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
