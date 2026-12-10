import { useId } from 'react';

interface TexturedHeadingProps {
  text: string;
  color?: 'vermilion' | 'cream' | 'ink';
  className?: string;
  fontSize?: number;
}

function getCharAdvance(ch: string, fontSize: number): number {
  if (ch === ' ') return fontSize * 0.34;
  if (ch === 'I' || ch === '1') return fontSize * 0.42;
  if (ch === '-' || ch === '.') return fontSize * 0.44;
  if (ch === 'T' || ch === 'J' || ch === 'L') return fontSize * 0.64;
  if (ch === 'M' || ch === 'W') return fontSize * 0.84;
  return fontSize * 0.71;
}

/**
 * Renders experimental display typography with SVG halftone,
 * vertical hatching, and organic blob cutouts inside bold condensed letterforms.
 */
export function TexturedHeading({
  text,
  color = 'vermilion',
  className = '',
  fontSize = 110,
}: TexturedHeadingProps) {
  const uid = useId().replace(/:/g, '');
  const fillHex =
    color === 'vermilion'
      ? '#EE3B16'
      : color === 'cream'
        ? '#F6F0E4'
        : '#14110F';
  const accentHex = color === 'cream' ? '#EE3B16' : '#F6F0E4';

  const chars = text.split('');
  let cursorX = 8;
  const positions = chars.map((ch) => {
    const x = cursorX;
    cursorX += getCharAdvance(ch, fontSize);
    return { ch, x };
  });

  const width = Math.max(120, cursorX + 12);
  const height = fontSize * 1.1;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label={text}
      style={{
        overflow: 'visible',
        display: 'block',
        width: '100%',
        maxWidth: `${width}px`,
        height: 'auto',
      }}
    >
      <defs>
        <pattern
          id={`hatch-${uid}`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <rect width="8" height="8" fill={fillHex} />
          <line x1="2" y1="0" x2="2" y2="8" stroke={accentHex} strokeWidth="1.8" opacity="0.85" />
          <circle cx="6" cy="4" r="1.1" fill={accentHex} opacity="0.7" />
        </pattern>

        <pattern
          id={`blobs-${uid}`}
          width="46"
          height="46"
          patternUnits="userSpaceOnUse"
        >
          <rect width="46" height="46" fill={fillHex} />
          <path
            d="M8 14 C14 4, 28 8, 24 20 C20 28, 4 24, 8 14 Z"
            fill={accentHex}
            opacity="0.92"
          />
          <path
            d="M28 28 C34 22, 44 26, 40 38 C36 44, 24 38, 28 28 Z"
            fill={accentHex}
            opacity="0.88"
          />
          <circle cx="14" cy="36" r="4" fill={accentHex} opacity="0.75" />
        </pattern>
      </defs>

      {positions.map(({ ch, x }, idx) => {
        if (ch === ' ') return null;
        const patternId = idx % 2 === 0 ? `blobs-${uid}` : `hatch-${uid}`;
        return (
          <text
            key={`${ch}-${idx}`}
            x={x}
            y={fontSize * 0.9}
            fill={`url(#${patternId})`}
            stroke={fillHex}
            strokeWidth="2.2"
            fontFamily="'Archivo Black', Impact, sans-serif"
            fontSize={fontSize}
            fontWeight="900"
            letterSpacing="-3"
            className="textured-glyph"
          >
            {ch}
          </text>
        );
      })}
    </svg>
  );
}
