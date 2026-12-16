import type { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

interface Props {
  title: string;
  right?: string;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

export default function Panel({ title, right, className = '', bodyClassName = '', children }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`panel ${inView ? 'panel-in' : ''} relative min-w-0 border border-green-900/80 bg-black/50 shadow-[0_0_24px_rgba(0,0,0,0.6)] ${className}`}
    >
      <span className="absolute -top-2.5 left-3 bg-[#040a05] px-2 text-[11px] uppercase tracking-widest text-green-500">
        {title}
      </span>
      {right && (
        <span className="absolute -top-2.5 right-3 bg-[#040a05] px-2 text-[11px] text-green-800">
          {right}
        </span>
      )}
      <div className={`p-5 ${bodyClassName}`}>{children}</div>
    </div>
  );
}
