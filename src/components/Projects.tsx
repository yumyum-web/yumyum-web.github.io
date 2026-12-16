import { useEffect, useRef, useState } from 'react';
import Panel from '@/components/Panel';
import SectionHeader from '@/components/SectionHeader';
import { projects } from '@/data/projects';
import { useInView } from '@/hooks/useInView';

export default function Projects() {
  const [selected, setSelected] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const { ref: sectionRef, inView } = useInView<HTMLElement>(0.1);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const section = document.getElementById('projects');
      if (!section || (e.target instanceof HTMLElement &&
        e.target.closest('input, textarea, select, button, a, [contenteditable]'))) return;
      const rect = section.getBoundingClientRect();
      const inViewSection = rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4;
      if (!inViewSection || projects.length === 0) return;

      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault();
        setSelected((s) => Math.min(s + 1, projects.length - 1));
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault();
        setSelected((s) => Math.max(s - 1, 0));
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    const row = list?.querySelectorAll<HTMLElement>('[data-row]').item(selected);
    if (!list || !row) return;

    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }, [selected]);

  const active = projects[selected];

  return (
    <section id="projects" ref={sectionRef} className="mx-auto max-w-6xl scroll-mt-14 px-4 py-16 font-mono">
      <SectionHeader index="03" title="projects" note="Select a project, or use the arrow keys while viewing this section." />

      <div className={`grid gap-5 lg:grid-cols-[2fr_3fr] transition-opacity duration-500 ${
        inView ? 'opacity-100' : 'opacity-0'
      }`}>
        <Panel title="~/projects" right={`${projects.length} items`} bodyClassName="p-2">
          <div ref={listRef} className="relative max-h-[420px] overflow-y-auto">
            {projects.map((p, i) => (
              <button
                key={p.id}
                data-row
                onClick={() => setSelected(i)}
                aria-pressed={i === selected}
                className={`flex w-full items-center gap-2 px-2 py-1.5 text-left text-[13px] transition-colors ${
                  i === selected
                    ? 'bg-green-500/15 text-green-200'
                    : 'text-green-600 hover:bg-green-400/5 hover:text-green-300'
                }`}
              >
                <span className="text-green-800">{i === selected ? '▶' : ' '}</span>
                <span className={p.featured ? 'text-amber-400' : 'text-green-800'}>
                  {i === selected ? '▼' : '►'}
                </span>
                <span className="truncate">
                  {p.title.toLowerCase().replace(/\s+/g, '-')}
                  {p.featured && <span className="ml-1 text-amber-400/80">★</span>}
                </span>
                <span className="ml-auto hidden shrink-0 text-[11px] text-green-900 sm:inline">
                  {p.category.toLowerCase().replace(/\s+/g, '-')}
                </span>
              </button>
            ))}
          </div>
        </Panel>

        <Panel
          title={active ? `preview: ${active.title.toLowerCase().replace(/\s+/g, '-')}` : 'preview'}
          right={active?.featured ? '★ featured' : undefined}
        >
          {active && (
            <div key={active.id} className="type-in flex h-full flex-col text-sm">
              <p className="text-green-800">
                <span className="text-green-500">$</span> cat{' '}
                {active.title.toLowerCase().replace(/\s+/g, '-')}.md
              </p>
              <p className="mt-3 flex-1 leading-relaxed text-green-200/85">{active.description}</p>

              <div className="mt-5 space-y-2">
                <p className="text-xs text-green-700">
                  <span className="text-green-500">├─</span> stack:
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.tech.map((t, i) => (
                    <span
                      key={t}
                      className="fade-up border border-green-900/80 px-2 py-0.5 text-xs text-green-400"
                      style={{ animationDelay: `${i * 60}ms` }}
                    >
                      {t.toLowerCase()}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 text-xs">
                {active.repo_url && (
                  <a
                    href={active.repo_url}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-green-900/80 px-3 py-1.5 text-green-400 transition-colors hover:border-green-400 hover:bg-green-400/10 hover:text-green-200"
                  >
                    View source
                  </a>
                )}
                {active.live_url && (
                  <a
                    href={active.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-green-900/80 px-3 py-1.5 text-green-400 transition-colors hover:border-green-400 hover:bg-green-400/10 hover:text-green-200"
                  >
                    Watch walkthrough
                  </a>
                )}
              </div>

            </div>
          )}
        </Panel>
      </div>
    </section>
  );
}
