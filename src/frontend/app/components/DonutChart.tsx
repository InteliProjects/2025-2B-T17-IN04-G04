'use client';

interface DonutChartProps {
  data: {
    label: string;
    value: number;
    color: string;
  }[];
  title?: string;
  size?: number;
}

export default function DonutChart({ data, title, size = 140 }: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  let currentOffset = 0;

  return (
    <div className="bg-white rounded-[20px] p-4 sm:p-5 h-full min-w-0 flex flex-col">
      {title && (
        <h3 className="text-[16px] sm:text-[18px] lg:text-[20px] font-bold text-[#21272a] mb-4 leading-tight flex-shrink-0">
          {title}
        </h3>
      )}
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 flex-1 min-h-0">
        {/* Chart */}
        <div className="flex-shrink-0 relative">
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="max-w-full h-auto">
            {/* Background circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#f0f0f0"
              strokeWidth={strokeWidth}
            />
            
            {/* Data segments */}
            {data.map((item, index) => {
              // Não renderiza segmentos com valor 0
              if (item.value === 0) {
                return null;
              }
              
              const percentage = total > 0 ? item.value / total : 0;
              const strokeDasharray = `${percentage * circumference} ${circumference}`;
              const strokeDashoffset = -currentOffset * circumference;
              currentOffset += percentage;
              
              return (
                <circle
                  key={index}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={item.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="butt"
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                  style={{ transition: 'stroke-dasharray 0.3s ease' }}
                />
              );
            })}
            
            {/* Center circle (white) */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius - strokeWidth / 2}
              fill="white"
            />
            
            {/* Center text */}
            <text
              x={size / 2}
              y={size / 2 - 4}
              textAnchor="middle"
              className="text-[24px] font-bold fill-[#21272a]"
            >
              {total}
            </text>
            <text
              x={size / 2}
              y={size / 2 + 14}
              textAnchor="middle"
              className="text-[12px] fill-[#697077]"
            >
              Total
            </text>
          </svg>
        </div>
        
        {/* Legend */}
        <div className="flex flex-col gap-2 sm:gap-3 min-w-0 w-full sm:w-auto justify-center">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div 
                className="w-3 h-3 sm:w-4 sm:h-4 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-[14px] sm:text-[16px] lg:text-[18px] text-[#697077] truncate flex-1">
                {item.label}
              </span>
              <span className="text-[14px] sm:text-[16px] lg:text-[18px] font-bold text-[#21272a] flex-shrink-0">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
