import { Language } from '../types/marketplace';

interface LanguageToggleProps {
  language: Language;
  onChange: (lang: Language) => void;
  variant?: 'light' | 'dark';
}

export function LanguageToggle({
  language,
  onChange,
  variant = 'light',
}: LanguageToggleProps) {
  const containerClass =
    variant === 'dark'
      ? 'bg-white/10 border border-white/15'
      : 'bg-slate-100 border border-slate-200';

  const activeClass =
    variant === 'dark'
      ? 'bg-[#2563EB] text-white shadow-sm'
      : 'bg-white text-[#0A1628] shadow-sm';

  const inactiveClass =
    variant === 'dark'
      ? 'text-blue-100 hover:text-white'
      : 'text-slate-600 hover:text-[#0A1628]';

  return (
    <div
      role="group"
      aria-label="Language Selector"
      className={`inline-flex items-center p-1 rounded-lg ${containerClass}`}
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        className={`px-3 py-1.5 min-h-[32px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'en' ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('hi')}
        className={`px-3 py-1.5 min-h-[32px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'hi' ? activeClass : inactiveClass
        }`}
      >
        हिंदी
      </button>
    </div>
  );
}
