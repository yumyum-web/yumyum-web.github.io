import DecodeText from '@/components/DecodeText';

interface Props {
  index: string;
  title: string;
  note?: string;
}

export default function SectionHeader({ index, title, note }: Props) {
  return (
    <div className="mb-6">
      <h2 className="flex items-center gap-2 whitespace-nowrap text-sm text-green-600" aria-label={title}>
        <span className="text-green-500">┌─[panel {index}/4]</span>
        <DecodeText text={`── ${title}`} />
        <span aria-hidden="true" className="max-w-sm flex-1 overflow-hidden text-green-800">
          {'─'.repeat(48)}
        </span>
      </h2>
      {note && <p className="mt-2 text-xs text-green-800">{note}</p>}
    </div>
  );
}
