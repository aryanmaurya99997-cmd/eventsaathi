interface LogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function Logo({ variant = 'light', compact = false }: LogoProps) {
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#0A1628]';
  const accentStroke = variant === 'dark' ? '#38BDF8' : '#2563EB';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-lg ${
          variant === 'dark' ? 'bg-blue-500/20 border border-blue-400/30' : 'bg-[#0A1628]'
        } ${compact ? 'w-8 h-8' : 'w-9 h-9'}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 28 28"
          fill="none"
          className={compact ? 'w-5 h-5' : 'w-5 h-5'}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="3" y="11" width="2.6" height="6" rx="1.3" fill={accentStroke} />
          <rect x="7.5" y="7" width="2.6" height="14" rx="1.3" fill="#FFFFFF" />
          <rect x="12" y="4" width="2.6" height="20" rx="1.3" fill={accentStroke} />
          <rect x="16.5" y="8" width="2.6" height="12" rx="1.3" fill="#FFFFFF" />
          <rect x="21" y="10.5" width="2.6" height="7" rx="1.3" fill={accentStroke} />
        </svg>
      </span>
      <span
        className={`font-display font-bold tracking-tight ${textColor} ${
          compact ? 'text-lg' : 'text-xl'
        }`}
      >
        Event<span className="text-[#2563EB]">Saathi</span>
      </span>
    </span>
  );
}
