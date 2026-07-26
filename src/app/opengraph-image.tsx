import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #07111f 0%, #0d1b2a 100%)',
          color: 'white',
          fontFamily: 'Space Grotesk',
          fontSize: 64,
          fontWeight: 700,
          padding: 80,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#3e7bfa', marginBottom: 16 }}>Eagle Watch Security</div>
          <div>Protecting People. Securing Tomorrow.</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
