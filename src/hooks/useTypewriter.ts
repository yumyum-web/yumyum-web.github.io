import { useEffect, useState } from 'react';

export function useTypewriter(text: string, typeMs: number) {
  const [length, setLength] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0,
  );

  useEffect(() => {
    if (length >= text.length) return;
    const timer = window.setTimeout(() => setLength((previous) => previous + 1), typeMs);
    return () => window.clearTimeout(timer);
  }, [length, text, typeMs]);

  return { current: text.slice(0, length), typing: length < text.length };
}
