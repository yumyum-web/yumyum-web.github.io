import { GraduationCap, MapPin, Rocket } from 'lucide-react';
import Panel from '@/components/Panel';
import SectionHeader from '@/components/SectionHeader';

const facts = [
  { icon: GraduationCap, key: 'degree', value: 'Computer Science & Engineering, University of Moratuwa' },
  { icon: MapPin, key: 'location', value: 'Sri Lanka' },
  { icon: Rocket, key: 'learning', value: 'distributed systems & cloud' },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-14 px-4 py-16 font-mono">
      <SectionHeader index="01" title="about" note="// panel 1: readable info about the author" />
      <div className="grid gap-5 md:grid-cols-[3fr_2fr]">
        <Panel title="bio.txt" right="read-only">
          <div className="space-y-4 text-sm leading-relaxed text-green-200/80">
            <p>
              <span className="text-green-400">&gt;</span> I'm a final-year Computer Science and Engineering undergraduate at the University of Moratuwa.
            </p>
            <p>
              <span className="text-green-400">&gt;</span> At Entgra, I owned map features and version migration for an electrical grid digital twin. I also built and maintain DY POS, a commercial point-of-sale system.
            </p>
            <p>
              <span className="text-green-400">&gt;</span> My final-year research combines code embeddings and dependency graphs to identify microservice boundaries in Java monoliths.
            </p>
          </div>
        </Panel>

        <div className="space-y-5">
          <Panel title="identity.json">
            <pre className="whitespace-pre text-[13px] leading-relaxed text-green-800">
              {'{\n  "handle":  "yumyum-web",\n  "role":    "cs_undergrad",\n  "focus":   "full-stack + ml",\n  "status":  "open_to_work"\n}'}
            </pre>
          </Panel>

          <Panel title="facts">
            <ul className="space-y-2.5 text-sm">
              {facts.map(({ icon: Icon, key, value }) => (
                <li key={key} className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0 text-green-500" />
                  <span className="text-green-700">{key}:</span>
                  <span className="text-green-200/80">{value}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </section>
  );
}
