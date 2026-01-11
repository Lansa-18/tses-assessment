import Image from 'next/image';

interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export function StatCard({ icon, label, value, trend }: StatCardProps) {
  return (
    <div className="flex items-center gap-3 rounded bg-[#F6F7F6] px-5 py-6">
      <Image
        src={icon}
        alt=""
        width={21}
        height={21}
        style={{ filter: 'invert(29%) sepia(94%) saturate(2843%) hue-rotate(210deg)' }}
      />
      <div className="flex flex-col gap-1">
        <span className="text-heading-md text-(--text-secondary)">{label}</span>
        <div className="flex items-center gap-2">
          <span className="text-heading-lg">{value}</span>
          {trend && (
            <div className="flex items-center gap-1">
              <Image
                src="/assets/icons/arrow-up.svg"
                alt=""
                width={13}
                height={8}
                style={{ filter: trend.isPositive ? 'invert(50%) sepia(94%) saturate(2843%) hue-rotate(80deg)' : '' }}
              />
              <span className="text-[10px] font-normal leading-[18px] text-(--success)">
                {trend.value}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}