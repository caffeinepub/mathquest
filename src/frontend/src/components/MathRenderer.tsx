import katex from 'katex';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface MathRendererProps {
  expression: string;
  displayMode?: boolean;
  className?: string;
}

export function MathRenderer({ expression, displayMode = false, className }: MathRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      try {
        katex.render(expression, containerRef.current, {
          displayMode,
          throwOnError: false,
          errorColor: '#f43f5e',
        });
      } catch (error) {
        console.error('KaTeX rendering error:', error);
        if (containerRef.current) {
          containerRef.current.textContent = expression;
        }
      }
    }
  }, [expression, displayMode]);

  return <div ref={containerRef} className={cn('katex-wrapper', className)} />;
}

// Helper to detect if a string contains LaTeX math
export function containsMath(text: string): boolean {
  return text.includes('$') || text.includes('\\');
}

// Parse mixed text with inline math
export function parseMathText(text: string): { type: 'text' | 'math'; content: string }[] {
  const parts: { type: 'text' | 'math'; content: string }[] = [];
  const regex = /\$(.*?)\$/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', content: text.slice(lastIndex, match.index) });
    }
    parts.push({ type: 'math', content: match[1] });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', content: text.slice(lastIndex) });
  }

  return parts.length > 0 ? parts : [{ type: 'text', content: text }];
}

interface MathTextProps {
  text: string;
  className?: string;
}

export function MathText({ text, className }: MathTextProps) {
  const parts = parseMathText(text);

  return (
    <span className={className}>
      {parts.map((part, i) =>
        part.type === 'math' ? (
          <MathRenderer key={i} expression={part.content} className="inline" />
        ) : (
          <span key={i}>{part.content}</span>
        )
      )}
    </span>
  );
}
