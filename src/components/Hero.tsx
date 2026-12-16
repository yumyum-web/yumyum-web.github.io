import { useTypewriter } from '@/hooks/useTypewriter';
import AsciiDonut from '@/components/AsciiDonut';

const commandLines = ['cat ~/focus.txt', 'ls ~/interests'];
const responses: Record<string, string> = {
  'cat ~/focus.txt': 'Commercial software, backend systems, and applied research.',
  'ls ~/interests': 'ml/  web/  systems/  open-source/  hackathons/',
};

function Prompt({ command }: { command: string }) {
  return (
    <span className="text-green-600">
      <span className="text-green-700">guest@portfolio:~$ </span>{command}
    </span>
  );
}

export default function Hero() {
  const { done, current, typing } = useTypewriter(commandLines, 35, 300);

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 py-14">
      <div className="pointer-events-none absolute inset-0">
        <AsciiDonut />
        <div className="scanlines absolute inset-0" />
        <div className="crt-flicker absolute inset-0" />
      </div>

      <div className="relative w-full max-w-3xl crt-on">
        <div className="border border-green-900/80 bg-black/70 shadow-[0_0_60px_rgba(16,185,129,0.08)]">
          <div className="flex items-center justify-between gap-2 border-b border-green-900/60 px-4 py-2 text-xs">
            <span className="whitespace-nowrap text-green-600">┌─ portfolio ─┐</span>
            <span className="hidden whitespace-nowrap text-green-700 sm:inline">// live session</span>
          </div>

          <div className="px-5 py-8 font-mono sm:px-8 sm:py-9">
            <p className="mb-2 hidden text-sm sm:block"><Prompt command="whoami" /></p>
            <h1 className="text-[clamp(1.25rem,6vw,2rem)] font-semibold leading-tight tracking-tight text-green-100">
              Yumeth Sumathipala
            </h1>
            <p className="mt-2 text-sm text-green-300">Software Engineering</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-green-200/80 sm:hidden">
              Commercial software, backend systems, and applied research.
            </p>

            <div className="mt-6 hidden min-h-36 space-y-3 text-sm leading-relaxed sm:block">
              {done.map((command) => (
                <div key={command}>
                  <p><Prompt command={command} /></p>
                  <p className="text-green-200/80">{responses[command]}</p>
                </div>
              ))}
              <p aria-hidden="true">
                <Prompt command={current} />
                {typing && <span className="cursor-blink ml-0.5 inline-block h-3.5 w-2 translate-y-0.5 bg-green-400" />}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-green-900/60 px-4 py-2.5 text-xs">
            <a href="#about" className="text-green-300 hover:text-green-100">
              <span className="hidden text-green-600 sm:inline">[1] </span>about me ↓
            </a>
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-green-500" />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
          {[
            { label: 'GitHub', href: 'https://github.com/yumyum-web' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yumeth-sumathipala' },
          ].map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="fade-up border border-green-900/80 px-3 py-1.5 text-green-400 transition-colors hover:border-green-400 hover:bg-green-400/10 hover:text-green-200"
              style={{ animationDelay: `${180 + index * 90}ms` }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
