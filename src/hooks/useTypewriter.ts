import { useEffect, useState } from 'react';

export function useTypewriter(lines: string[], typeMs = 45, pauseMs = 500) {
  const [done, setDone] = useState<string[]>([]);
  const [current, setCurrent] = useState('');
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const line = lines[lineIndex];
    if (current.length < line.length) {
      const t = setTimeout(() => setCurrent(line.slice(0, current.length + 1)), typeMs);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setDone((d) => [...d, line]);
      setCurrent('');
      setLineIndex((i) => i + 1);
    }, pauseMs);
    return () => clearTimeout(t);
  }, [current, lineIndex, lines, typeMs, pauseMs]);

  return { done, current, typing: lineIndex < lines.length };
}
