'use client';

import Link from 'next/link';

interface StatusCardProps {
  title: string;
  value: number | string;
  badge?: {
    value: string;
    positive?: boolean;
  };
  href?: string;
}

export default function StatusCard({ title, value, badge, href }: StatusCardProps) {
  const content = (
    <>
      <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-[#697077] font-normal mb-2 leading-tight line-clamp-2">
        {title}
      </p>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-[#21272a] truncate">
          {value}
        </span>
        {badge && (
          <span className="bg-[#ff6200] text-white text-[12px] sm:text-[14px] lg:text-[16px] font-medium px-2 sm:px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0">
            {badge.value}
          </span>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <Link 
        href={href}
        className="bg-white rounded-[20px] p-4 lg:p-5 w-full min-w-0 flex-1 flex flex-col justify-center hover:shadow-md hover:bg-gray-50 transition-all cursor-pointer"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="bg-white rounded-[20px] p-4 lg:p-5 w-full min-w-0 flex-1 flex flex-col justify-center">
      {content}
    </div>
  );
}
