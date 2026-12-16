import { useEffect, useState } from 'react';
import { useTypewriter } from '@/hooks/useTypewriter';
import AsciiDonut from '@/components/AsciiDonut';

type Phase = 'off' | 'boot' | 'shell';

const BOOT_STEPS = [
  { label: 'POST', detail: 'memory check 640K ... OK', ms: 500 },
  { label: 'cpu', detail: 'x86_64 · 8 cores detected', ms: 400 },
  { label: 'mount', detail: '/dev/portfolio ... mounted', ms: 450 },
  { label: 'net', detail: 'github.com/yumyum-web ... reachable', ms: 400 },
  { label: 'display', detail: 'crt phosphor ... warm', ms: 350 },
];

const commandLines = ['whoami', 'cat ~/tagline.txt', 'ls ~/interests', './init --portfolio'];

const responses: Record<string, string[]> = {
  'whoami': ['Yumeth Sumathipala — software engineering'],
  'cat ~/tagline.txt': [
    'I build and maintain software for real users.',
    'Commercial applications, backend systems, and applied research.',
  ],
  'ls ~/interests': ['ml/  web/  systems/  open-source/  hackathons/'],
  './init --portfolio': ['[ok] loading sections ......... done', '[ok] rendering tui ............. done'],
};

export default function Hero() {
  const [phase, setPhase] = useState<Phase>('off');
  const [step, setStep] = useState(0);
  const { done, current, typing } = useTypewriter(commandLines, 35, 300);

  useEffect(() => {
    const t = setTimeout(() => setPhase('boot'), 250);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== 'boot') return;
    if (step >= BOOT_STEPS.length) {
      const t = setTimeout(() => setPhase('shell'), 300);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), BOOT_STEPS[step].ms);
    return () => clearTimeout(t);
  }, [phase, step]);

  if (phase !== 'shell') {
    return (
      <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-14">
        <div className={`w-full max-w-3xl ${
          phase === 'off' ? '' : 'crt-on'
        }`}>
          <div className="border border-green-900/80 bg-black/80 p-8 font-mono text-sm shadow-[0_0_80px_rgba(16,185,129,0.07)]">
            {phase === 'off' ? (
              <p className="flex h-64 items-center justify-center text-green-900">· · ·</p>
            ) : (
              <div className="h-64 space-y-1.5">
                {BOOT_STEPS.slice(0, step).map((s) => (
                  <p key={s.label} className="boot-line text-green-600">
                    <span className="text-green-400">[ .. ]</span> {s.label}: {s.detail}
                  </p>
                ))}
                {step >= BOOT_STEPS.length && (
                  <p className="text-green-300">[ ok ] tui ready. launching shell…</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-14">
      <div className="pointer-events-none absolute inset-0">
        <AsciiDonut />
        <div className="scanlines absolute inset-0" />
        <div className="crt-flicker absolute inset-0" />
      </div>

      <div className="relative w-full max-w-3xl crt-on">
        <div className="border border-green-900/80 bg-black/70 shadow-[0_0_60px_rgba(16,185,129,0.08)]">
          <div className="flex items-center justify-between border-b border-green-900/60 px-4 py-2 text-xs">
            <span className="text-green-600">┌─ tui v2.4.1 ─┐</span>
            <span className="text-green-500">yumyum-web — portfolio.os</span>
            <span className="text-green-800">utf-8 · 100%</span>
          </div>

          <div className="min-h-[380px] space-y-1.5 p-6 font-mono text-sm leading-relaxed sm:text-[15px]">
            <pre className="hidden text-green-500 sm:block">
{String.raw`   __   __  ___     ___  ___  ___ ___  ___
  |  | |  || . |   | __||_ -||  _| -_|_ -|
  |__|_|__||___|   |__||___||__|___|___|`}
            </pre>

            <p className="text-green-600">
              welcome to <span className="text-green-300">yumyum-web</span>'s terminal. everything you
              see is a section — jump with the keys in the status bar below.
            </p>

            {done.map((cmd) => (
              <div key={cmd} className="pt-2">
                <p>
                  <span className="text-green-400">guest@yumyum-web</span>
                  <span className="text-green-700">:</span>
                  <span className="text-cyan-400">~</span>
                  <span className="text-green-700">$ </span>
                  <span className="text-slate-200">{cmd}</span>
                </p>
                {responses[cmd]?.map((r) => (
                  <p key={r} className={`${r.startsWith('[ok]') ? 'text-green-500' : 'text-green-200/80'}`}>
                    {r}
                  </p>
                ))}
              </div>
            ))}

            <p className="pt-2">
              <span className="text-green-400">guest@yumyum-web</span>
              <span className="text-green-700">:</span>
              <span className="text-cyan-400">~</span>
              <span className="text-green-700">$ </span>
              <span className="text-slate-200">{current}</span>
              {typing && <span className="cursor-blink ml-0.5 inline-block h-4 w-2.5 translate-y-0.5 bg-green-400" />}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-green-900/60 px-4 py-2 text-xs text-green-700">
            <span>
              <span className="text-green-400">scroll</span> or press{' '}
              <a href="#about" className="text-green-300 underline decoration-dotted underline-offset-2 hover:text-green-100">
                [1] about
              </a>{' '}
              to begin
            </span>
            <span className="flex items-center gap-2">
              <span className="hidden sm:inline">// live session</span>
              <span className={`inline-block h-2 w-2 rounded-full ${typing ? 'bg-green-400' : 'bg-green-800'}`} />
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
          {[
            { label: 'github.com/yumyum-web', href: 'https://github.com/yumyum-web' },
            { label: 'linkedin', href: 'https://www.linkedin.com/in/yumeth-sumathipala' },
          ].map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="fade-up border border-green-900/80 px-3 py-1.5 text-green-400 transition-colors hover:border-green-400 hover:bg-green-400/10 hover:text-green-200"
              style={{ animationDelay: `${400 + i * 120}ms` }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
