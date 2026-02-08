'use client';

import { useState } from 'react';

const FilterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 3H2L10 12.46V19L14 21V12.46L22 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronDownIcon = ({ isOpen }: { isOpen?: boolean }) => (
  <svg 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
  >
    <path d="M6 9L12 15L18 9" stroke="#697077" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="11" cy="11" r="7" stroke="#697077" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 21L16.65 16.65" stroke="#697077" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

interface FilterOption {
  value: string;
  label: string;
}

interface FilterPanelProps {
  cities?: FilterOption[];
  severities?: FilterOption[];
  onCityChange?: (city: string) => void;
  onSeverityChange?: (severity: string) => void;
  onSearch?: (query: string) => void;
  searchPlaceholder?: string;
}

export default function FilterPanel({
  cities = [{ value: 'all', label: 'Todas as cidades' }],
  severities = [{ value: 'all', label: 'Todos os status' }],
  onCityChange,
  onSeverityChange,
  onSearch,
  searchPlaceholder = "Buscar por ID ou endereço",
}: FilterPanelProps) {
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [severityDropdownOpen, setSeverityDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  const handleCityChange = (value: string) => {
    setSelectedCity(value);
    setCityDropdownOpen(false);
    onCityChange?.(value);
  };

  const handleSeverityChange = (value: string) => {
    setSelectedSeverity(value);
    setSeverityDropdownOpen(false);
    onSeverityChange?.(value);
  };
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    onSearch?.(e.target.value);
  };

  return (
    <div className="bg-white rounded-[20px] p-4 sm:p-5 w-full">
      {/* Search Bar with Filter Button */}
      <div className="relative w-full">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <SearchIcon />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder={searchPlaceholder}
          className="w-full h-12 sm:h-14 pl-12 pr-28 bg-[#fff8eb] rounded-[16px] text-[15px] sm:text-[16px] text-[#697077] font-normal placeholder:text-[#697077] focus:outline-none focus:ring-2 focus:ring-[#ff6200]/20 transition-all"
        />
        <button
          onClick={() => setFiltersExpanded(!filtersExpanded)}
          className={`absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 p-0 bg-transparent shadow-none`}
        >
          <span
            className={`w-9 h-9 flex items-center justify-center rounded-full bg-white shadow transition-all duration-300 ${filtersExpanded ? 'scale-110 ring-2 ring-[#ff6200]/40' : 'scale-100'}`}
          >
            <FilterIcon />
          </span>
        </button>
      </div>

      {/* Collapsible Filters com animação */}
      <div
        className={`transition-all duration-400 relative ${filtersExpanded ? 'max-h-[400px] opacity-100 scale-y-100 mt-4 pt-4' : 'max-h-0 opacity-0 scale-y-90'}`}
        style={{ borderTop: filtersExpanded ? '1px solid #f3f3f3' : 'none', zIndex: 10 }}
      >
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {/* City Filter */}
          <div className="flex-1 min-w-0">
            <label className="text-[14px] sm:text-[15px] text-[#697077] mb-2 block">
              Localidade
            </label>
            <div className="relative">
              <button
                className="w-full flex items-center justify-between bg-[#fff8eb] rounded-[12px] px-3 sm:px-4 py-2.5 sm:py-3 text-[14px] sm:text-[15px] text-[#697077]"
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
              >
                <span className="truncate">{cities.find(c => c.value === selectedCity)?.label || 'Selecionar'}</span>
                <ChevronDownIcon isOpen={cityDropdownOpen} />
              </button>
              <div
                className={`absolute top-full left-0 right-0 mt-1 bg-white rounded-[12px] shadow-lg z-50 border border-gray-100 overflow-y-auto transition-all duration-400 ${cityDropdownOpen ? 'max-h-48 opacity-100 scale-y-100' : 'max-h-0 opacity-0 scale-y-90 pointer-events-none'}`}
              >
                {cities.map((city) => (
                  <button
                    key={city.value}
                    className="w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[14px] sm:text-[15px] text-[#697077] hover:bg-[#fff8eb] first:rounded-t-[12px] last:rounded-b-[12px]"
                    onClick={() => handleCityChange(city.value)}
                  >
                    {city.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Severity Filter */}
          <div className="flex-1 min-w-0">
            <label className="text-[14px] sm:text-[15px] text-[#697077] mb-2 block">
              Severidade
            </label>
            <div className="relative">
              <button
                className="w-full flex items-center justify-between bg-[#fff8eb] rounded-[12px] px-3 sm:px-4 py-2.5 sm:py-3 text-[14px] sm:text-[15px] text-[#697077]"
                onClick={() => setSeverityDropdownOpen(!severityDropdownOpen)}
              >
                <span className="truncate">{severities.find(s => s.value === selectedSeverity)?.label || 'Selecionar'}</span>
                <ChevronDownIcon isOpen={severityDropdownOpen} />
              </button>
              <div
                className={`absolute top-full left-0 right-0 mt-1 bg-white rounded-[12px] shadow-lg z-50 border border-gray-100 overflow-y-auto transition-all duration-400 ${severityDropdownOpen ? 'max-h-48 opacity-100 scale-y-100' : 'max-h-0 opacity-0 scale-y-90 pointer-events-none'}`}
              >
                {severities.map((severity) => (
                  <button
                    key={severity.value}
                    className="w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[14px] sm:text-[15px] text-[#697077] hover:bg-[#fff8eb] first:rounded-t-[12px] last:rounded-b-[12px]"
                    onClick={() => handleSeverityChange(severity.value)}
                  >
                    {severity.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
