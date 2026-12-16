import Panel from '@/components/Panel';
import SectionHeader from '@/components/SectionHeader';

const groups = [
  { title: 'languages', items: ['Java', 'Python', 'TypeScript', 'SQL'] },
  { title: 'web & desktop', items: ['React', 'Next.js', 'Electron', 'NestJS', 'FastAPI'] },
  { title: 'data & messaging', items: ['PostgreSQL', 'ClickHouse', 'Kafka', 'MQTT'] },
  { title: 'cloud & delivery', items: ['AWS', 'Docker', 'GitHub Actions', 'Linux'] },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-14 px-4 py-16 font-mono">
      <SectionHeader index="02" title="skills" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map(({ title, items }) => (
          <Panel key={title} title={title}>
            <ul className="space-y-3 text-[13px] text-green-200/90">
              {items.map((item, index) => (
                <li key={item} className="skill-item flex items-center gap-2" style={{ animationDelay: `${index * 65}ms` }}>
                  <span aria-hidden="true" className="text-green-500">›</span>
                  {item}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </section>
  );
}
