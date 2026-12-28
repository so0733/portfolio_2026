import { ImageResponse } from 'next/og';

export const alt = '소철현 Software Engineer Portfolio';
export const size = { width: 1200, height: 630 };

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(120deg, #0b1020, #183465)', color: 'white', width: '100%', height: '100%', padding: 96 }}>
      <span style={{ fontSize: 34, color: '#8ec5fc', letterSpacing: 6 }}>SO0733 / PORTFOLIO 2026</span>
      <span style={{ fontSize: 94, marginTop: 32 }}>Software Engineer</span>
      <span style={{ fontSize: 36, marginTop: 48, color: '#e0c3fc' }}>Projects · Skills · Contact</span>
    </div>, size
  );
}
