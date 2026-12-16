import { useEffect, useState } from 'react';

const tabs = [
  { key: '1', label: 'about', href: '#about' },
  { key: '2', label: 'skills', href: '#skills' },
  { key: '3', label: 'projects', href: '#projects' },
  { key: '4', label: 'contact', href: '#contact' },
];

export default function TopBar() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-green-900/80 bg-black/90 backdrop-blur">
      <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-4 text-xs">
        <span className="text-green-400">
          <span className="text-green-700">[0]</span> yumyum-web@portfolio
        </span>

        <nav className="hidden items-center gap-1 sm:flex">
          {tabs.map((t) => (
            <a
              key={t.key}
              href={t.href}
              className="px-2 py-0.5 text-green-300 transition-colors hover:bg-green-400/10 hover:text-green-100"
            >
              <span className="text-green-800">{t.key}:</span>
              {t.label}
            </a>
          ))}
        </nav>

        <span className="text-green-600">{now.toTimeString().slice(0, 8)}</span>
      </div>
    </header>
  );
}
