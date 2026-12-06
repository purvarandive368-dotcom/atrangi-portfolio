import { useScrambleText } from '../hooks/useScrambleText';

interface ScrambleTextProps {
  text: string;
  durationMs?: number;
  className?: string;
}

export function ScrambleText({ text, durationMs = 680, className }: ScrambleTextProps) {
  const display = useScrambleText(text, durationMs);
  return <span className={className}>{display}</span>;
}
