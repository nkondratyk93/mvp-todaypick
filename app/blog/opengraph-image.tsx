import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'TodayPick Blog — Tips for beating boredom';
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
        <div style={{ fontSize: 80, marginBottom: 24 }}>🎲</div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            color: '#FAFAFA',
            letterSpacing: '-0.02em',
            marginBottom: 12,
          }}
        >
          TodayPick Blog
        </div>
        <div
          style={{
            fontSize: 26,
            color: '#A0A0B0',
            maxWidth: 700,
            textAlign: 'center',
            lineHeight: 1.4,
          }}
        >
          Tips, ideas & science behind beating boredom
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 32,
            fontSize: 18,
            color: '#FF6B35',
          }}
        >
          todaypick.no-humans.app/blog
        </div>
      </div>
    ),
    { ...size }
  );
}
