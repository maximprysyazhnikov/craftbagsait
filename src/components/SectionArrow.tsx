import { ArrowDown, ArrowUp } from 'lucide-react';

interface SectionArrowProps {
  href: string;
  label: string;
  dark?: boolean;
  up?: boolean;
}

export function SectionArrow({ href, label, dark = false, up = false }: SectionArrowProps) {
  const Icon = up ? ArrowUp : ArrowDown;
  return (
    <div className="flex justify-center pt-8 sm:pt-10">
      <a
        href={href}
        aria-label={label}
        title={label}
        className={`group inline-flex flex-col items-center gap-2 rounded-sm px-4 py-2 text-[11px] tracking-wide focus-visible:outline-2 focus-visible:outline-offset-4 ${dark ? 'text-[#D6CFC3] hover:text-white' : 'text-[#6E6961] hover:text-[#141413]'}`}
      >
        <span className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${dark ? 'border-white/25 group-hover:bg-white/10' : 'border-[#CFC9BC] group-hover:bg-[#EAE5DA]'}`}>
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <span>{label}</span>
      </a>
    </div>
  );
}
