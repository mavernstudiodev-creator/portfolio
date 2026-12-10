interface TornDividerProps {
  topColor: 'vermilion' | 'cream';
  bottomColor: 'vermilion' | 'cream';
  flip?: boolean;
}

export function TornDivider({ topColor, bottomColor, flip = false }: TornDividerProps) {
  const topHex = topColor === 'vermilion' ? 'var(--vermilion)' : 'var(--cream)';
  const bottomHex = bottomColor === 'vermilion' ? 'var(--vermilion)' : 'var(--cream)';

  return (
    <div
      className="torn-divider"
      aria-hidden="true"
      style={{ backgroundColor: topHex }}
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        style={flip ? { transform: 'scaleX(-1)' } : undefined}
      >
        {/* Subtle torn paper fiber shadow strip */}
        <path
          d="M0,48 L65,30 L124,52 L196,24 L274,45 L348,18 L430,49 L512,26 L590,54 L676,20 L758,47 L844,22 L924,52 L1005,28 L1086,49 L1164,19 L1248,44 L1336,27 L1440,46 L1440,96 L0,96 Z"
          fill="var(--paper-ash)"
          opacity="0.7"
        />
        {/* Main bottom paper sheet */}
        <path
          d="M0,56 L72,38 L138,60 L212,33 L284,54 L360,29 L438,58 L520,35 L604,61 L684,31 L770,56 L852,33 L934,60 L1016,37 L1096,57 L1178,28 L1260,52 L1348,36 L1440,54 L1440,96 L0,96 Z"
          fill={bottomHex}
        />
      </svg>
    </div>
  );
}
