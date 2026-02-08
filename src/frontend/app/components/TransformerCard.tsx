'use client';

import Link from 'next/link';

const LocationIcon = () => (
  <svg width="18" height="18" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8.5 9.5625C9.67259 9.5625 10.625 8.61009 10.625 7.4375C10.625 6.26491 9.67259 5.3125 8.5 5.3125C7.32741 5.3125 6.375 6.26491 6.375 7.4375C6.375 8.61009 7.32741 9.5625 8.5 9.5625Z" stroke="#697077" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8.5 1.0625C6.80838 1.0625 5.18586 1.73482 3.98966 2.93101C2.79347 4.12721 2.12115 5.74973 2.12115 7.4375C2.12115 8.93458 2.47802 9.90469 3.1875 10.625L8.5 15.9375L13.8125 10.625C14.522 9.90469 14.8789 8.93458 14.8789 7.4375C14.8789 5.74973 14.2065 4.12721 13.0103 2.93101C11.8141 1.73482 10.1916 1.0625 8.5 1.0625Z" stroke="#697077" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7.5" cy="7.5" r="6.25" stroke="#697077" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7.5 3.75V7.5L10 8.75" stroke="#697077" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ThermometerIcon = ({ color }: { color: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 14.76V3.5C14 2.83696 13.7366 2.20107 13.2678 1.73223C12.7989 1.26339 12.163 1 11.5 1C10.837 1 10.2011 1.26339 9.73223 1.73223C9.26339 2.20107 9 2.83696 9 3.5V14.76C8.09769 15.3109 7.40679 16.1372 7.02178 17.1152C6.63677 18.0931 6.57728 19.1695 6.85217 20.1851C7.12707 21.2008 7.72187 22.1002 8.55259 22.7485C9.38331 23.3967 10.4044 23.7574 11.46 23.7765C12.5156 23.7956 13.5494 23.4719 14.4036 22.8536C15.2577 22.2353 15.8852 21.3573 16.1969 20.3516C16.5086 19.3459 16.4879 18.2676 16.1383 17.2751C15.7886 16.2826 15.1289 15.4303 14.252 14.846" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#d11919" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const WarningIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 9V13M12 17H12.01M10.29 3.86L1.82 18C1.64 18.3 1.55 18.64 1.55 19C1.55 19.36 1.64 19.7 1.82 20C2 20.3 2.26 20.56 2.56 20.74C2.86 20.92 3.2 21.01 3.56 21.01H20.44C20.8 21.01 21.14 20.92 21.44 20.74C21.74 20.56 22 20.3 22.18 20C22.36 19.7 22.45 19.36 22.45 19C22.45 18.64 22.36 18.3 22.18 18L13.71 3.86C13.53 3.56 13.27 3.32 12.97 3.14C12.67 2.96 12.33 2.87 12 2.87C11.67 2.87 11.33 2.96 11.03 3.14C10.73 3.32 10.47 3.56 10.29 3.86Z" stroke="#ff9800" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export type TransformerStatus = 'critical' | 'severe' | 'adequate';

export interface Transformer {
  id: string;
  name: string;
  address: string;
  city: string;
  temperature: number;
  lastUpdate: string;
  status: TransformerStatus;
  hasWarning: boolean;
  hasAlert: boolean;
  location: {
    lat: number;
    lng: number;
  };
}

interface TransformerCardProps {
  transformer: Transformer;
  onClick?: () => void;
}

const getStatusColor = (status: TransformerStatus): string => {
  switch (status) {
    case 'critical':
      return '#d11919';
    case 'severe':
      return '#ff9800';
    case 'adequate':
      return '#56d250';
    default:
      return '#697077';
  }
};

export default function TransformerCard({ transformer, onClick }: TransformerCardProps) {
  const statusColor = getStatusColor(transformer.status);

  return (
    <Link 
      href={`/transformador/${transformer.id}`}
      className="flex items-center justify-between gap-2 sm:gap-3 bg-white rounded-[18px] p-3 sm:p-4 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 min-w-0"
      onClick={onClick}
    >
      <div className="flex items-start gap-2 sm:gap-3 min-w-0 flex-1">
        {/* Status indicator */}
        <div className="flex flex-col items-center gap-1 flex-shrink-0 mt-1">
          <div 
            className="w-4 h-4 sm:w-5 sm:h-5 rounded-full"
            style={{ backgroundColor: statusColor }}
          />
          {/* Alert/Warning indicators */}
          <div className="flex gap-0.5">
            {transformer.hasAlert && (
              <div className="animate-pulse">
                <AlertIcon />
              </div>
            )}
            {transformer.hasWarning && !transformer.hasAlert && (
              <WarningIcon />
            )}
          </div>
        </div>
        
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          {/* Transformer name */}
          <span className="text-[16px] sm:text-[18px] lg:text-[20px] font-bold text-[#424242] truncate">
            {transformer.name}
          </span>
          
          {/* Address */}
          <div className="flex items-center gap-1.5 min-w-0">
            <LocationIcon />
            <span className="text-[13px] sm:text-[14px] lg:text-[15px] text-[#697077] truncate">
              {transformer.address}
            </span>
          </div>
          
          {/* Last update */}
          <div className="flex items-center gap-1.5">
            <ClockIcon />
            <span className="text-[13px] sm:text-[14px] lg:text-[15px] text-[#697077] whitespace-nowrap">
              Atualizado às {transformer.lastUpdate}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
        {/* Temperature */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          <div className="scale-75 sm:scale-100"><ThermometerIcon color={statusColor} /></div>
          <span className="text-[16px] sm:text-[18px] lg:text-[20px] font-bold text-[#424242] whitespace-nowrap">
            {transformer.temperature}°C
          </span>
        </div>
      </div>
    </Link>
  );
}
