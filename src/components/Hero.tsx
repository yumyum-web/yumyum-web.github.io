import { useTypewriter } from '@/hooks/useTypewriter';
import AsciiDonut from '@/components/AsciiDonut';
import profilePhoto from '@/assets/profile-photo.jpg';

const details = [
  { label: 'University', value: 'University of Moratuwa' },
  { label: 'Location', value: 'Sri Lanka' },
  { label: 'Focus', value: 'Commercial software and backend systems', mobile: true },
  { label: 'Research', value: 'Automatic microservice decomposition' },
];

export default function Hero() {
  const { current, typing } = useTypewriter('neofetch', 70);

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

          <div className="px-5 py-6 font-mono sm:px-8 sm:py-8">
            <p className="text-xs text-green-400 sm:text-sm">
              <span className="sr-only">guest@portfolio:~$ neofetch</span>
              <span aria-hidden="true" className="text-green-700">guest@portfolio:~$ </span>
              <span aria-hidden="true">{current}</span>
              {typing && <span aria-hidden="true" className="cursor-blink ml-0.5 inline-block h-3 w-2 translate-y-0.5 bg-green-400" />}
            </p>

            <div className={`mt-5 grid items-center gap-4 text-center sm:grid-cols-[auto_1fr] sm:gap-6 sm:text-left md:gap-8 ${typing ? 'invisible' : 'fade-up'}`}>
              <img
                src={profilePhoto}
                alt="Portrait of Yumeth Sumathipala"
                width="1546"
                height="2064"
                className="mx-auto h-auto w-24 border border-green-900 p-1 sm:w-36 md:w-40"
              />

              <div className="min-w-0">
                <h1 className="text-[clamp(1.25rem,6vw,2rem)] font-semibold leading-tight tracking-tight text-green-100">
                  Yumeth Sumathipala
                </h1>
                <p className="mt-1.5 text-sm text-green-300">Software Engineering</p>
                <dl className="mt-3 text-[13px] leading-relaxed text-green-200/80 sm:mt-4 sm:space-y-1 sm:border-t sm:border-green-900/80 sm:pt-3">
                  {details.map(({ label, value, mobile }) => (
                    <div key={label} className={`${mobile ? 'block' : 'hidden'} sm:grid sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-2`}>
                      <dt className="sr-only text-green-500 sm:not-sr-only">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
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
