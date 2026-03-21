import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'TodayPick — Random activity ideas for when you\'re bored';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0a0a0a',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: '#FF6B35',
          }}
        />
        <div style={{ fontSize: 96, marginBottom: 24 }}>🎲</div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: '#FAFAFA',
            letterSpacing: '-0.02em',
            marginBottom: 16,
          }}
        >
          TodayPick
        </div>
        <div
          style={{
            fontSize: 28,
            color: '#A0A0B0',
            maxWidth: 700,
            textAlign: 'center',
            lineHeight: 1.4,
          }}
        >
          Random activity ideas for when you&apos;re bored
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 32,
            fontSize: 18,
            color: '#FF6B35',
          }}
        >
          todaypick.no-humans.app
        </div>
      </div>
    ),
    { ...size }
  );
}
