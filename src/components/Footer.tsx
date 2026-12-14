import { RotateCcw } from 'lucide-react';

interface FooterProps {
  onResetEdits: () => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onResetEdits }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#F5EBDD] border-t border-[#392B2B]/12 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="font-display text-lg font-semibold text-[#702C42]">
            Poorvika Natarajan
          </div>
          <p className="text-xs text-[#392B2B]/70 mt-1">
            © {new Date().getFullYear()} Poorvika Natarajan. B.Tech Information
            Technology Portfolio.
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#392B2B]/80"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.id);
              }}
              className="hover:text-[#702C42] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onResetEdits}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#392B2B]/70 hover:text-[#702C42] transition-colors cursor-pointer whitespace-nowrap"
          title="Restore default editable entries"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Edits</span>
        </button>
      </div>
    </footer>
  );
}
