import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';

const GLYPHS = '!<>-_\\/[]{}=+*^?#%$@';

interface Props {
  text: string;
  className?: string;
  speed?: number;
}

export default function DecodeText({ text, className, speed = 26 }: Props) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [output, setOutput] = useState(() =>
    text.replace(/[a-z0-9]/gi, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]),
  );

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      const locked = Math.floor(frame * 1.4);
      let out = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === '\n' || !/[a-z0-9]/i.test(ch)) {
          out += ch;
        } else if (i < locked) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setOutput(out);
      if (locked >= text.length) {
        setOutput(text);
        clearInterval(id);
      }
    }, speed);
    return () => clearInterval(id);
  }, [inView, text, speed]);

  return (
    <span ref={ref} className={className}>
      {output}
    </span>
  );
}
