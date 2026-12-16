import { useState, type FormEvent } from 'react';
import Panel from '@/components/Panel';
import SectionHeader from '@/components/SectionHeader';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase) return;
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMsg('Please fill in all fields.');
      return;
    }

    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert({ name, email, message });

    if (error) {
      setStatus('error');
      setErrorMsg('Could not send. Try again or use the email link.');
      return;
    }

    form.reset();
    setStatus('sent');
  }

  const fieldClass =
    'w-full border border-green-900/80 bg-black/70 px-3 py-2 text-sm text-green-200 placeholder-green-900 outline-none transition-colors focus:border-green-400 focus:shadow-[0_0_12px_rgba(16,185,129,0.2)]';

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-14 px-4 py-16 font-mono">
      <SectionHeader index="04" title="contact" note="Reach out about engineering roles and collaborations." />

      <div className={supabase ? "grid gap-5 md:grid-cols-[2fr_3fr]" : "max-w-xl"}>
        <Panel title="direct-channels">
          <div className="space-y-3 text-[13px]">
            {[
              { label: 'yumethsumathipala@gmail.com', href: 'mailto:yumethsumathipala@gmail.com' },
              { label: 'yumeth.22@cse.mrt.ac.lk', href: 'mailto:yumeth.22@cse.mrt.ac.lk' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yumeth-sumathipala', external: true },
              { label: 'GitHub', href: 'https://github.com/yumyum-web', external: true },
            ].map(({ label, href, external }) => (
              <a
                key={href}
                href={href}
                target={external ? '_blank' : undefined}
                rel="noreferrer"
                className="flex items-center justify-between gap-1 border border-green-900/80 px-2.5 py-3 text-green-300 transition-colors hover:border-green-400 hover:bg-green-400/10 hover:text-green-200"
              >
                <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
                {external && <span aria-hidden="true" className="shrink-0 text-green-600">↗</span>}
              </a>
            ))}
          </div>
        </Panel>

        {supabase && (status === 'sent' ? (
          <Panel title="send.log">
            <div className="flex h-full flex-col items-center justify-center gap-3 py-10 text-center">
              <p role="status" className="border-y border-green-900/80 px-3 py-2 text-sm text-green-400">
                ✓ message accepted
              </p>
              <p className="text-sm text-green-200/80">
                Thanks for reaching out — I'll reply to your email soon.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="border border-green-900/80 px-4 py-2 text-xs text-green-400 transition-colors hover:border-green-400 hover:bg-green-400/10 hover:text-green-200"
              >
                $ mail --again
              </button>
            </div>
          </Panel>
        ) : (
          <Panel title="new-message" right="draft">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs text-green-700">
                    --name
                  </label>
                  <input id="name" name="name" type="text" required maxLength={120} placeholder="Jane Doe" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs text-green-700">
                    --from
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    maxLength={254}
                    required
                    placeholder="jane@example.com"
                    className={fieldClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs text-green-700">
                  --body
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  maxLength={4000}
                  placeholder="Hi! I came across your portfolio and..."
                  className={`${fieldClass} resize-none`}
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-400">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="border border-green-400 bg-green-500/15 px-6 py-2.5 text-sm text-green-200 transition-all hover:bg-green-400/25 hover:shadow-[0_0_20px_rgba(16,185,129,0.25)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === 'sending' ? '▌ sending…' : '$ send_message'}
              </button>
            </form>
          </Panel>
        ))}
      </div>
    </section>
  );
}
