import DecodeText from '@/components/DecodeText';

interface Props {
  index: string;
  title: string;
  note?: string;
}

export default function SectionHeader({ index, title, note }: Props) {
  const label = `\u2500\u2500 ${title} `;
  const dashes = '\u2500'.repeat(Math.max(4, 48 - label.length));
  return (
    <div className="mb-6">
      <p className="text-sm text-green-700">
        <span className="text-green-500">\u250C\u2500[panel {index}/4]</span>{' '}
        <DecodeText text={label + dashes} />
      </p>
      {note && <p className="mt-2 text-xs text-green-800">{note}</p>}
    </div>
  );
}
