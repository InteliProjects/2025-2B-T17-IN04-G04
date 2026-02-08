'use client';

interface MapLegendProps {
  className?: string;
}

export default function MapLegend({ className = '' }: MapLegendProps) {
  const items = [
    { label: 'Crítico', color: '#d11919' },
    { label: 'Precário', color: '#ff9800' },
    { label: 'Adequado', color: '#56d250' },
  ];

  return (
    <div className={`flex items-center gap-8 bg-white rounded-[20px] px-8 py-4 ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-3">
          <div 
            className="w-5 h-5 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-[18px] font-semibold text-[#424242]">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
