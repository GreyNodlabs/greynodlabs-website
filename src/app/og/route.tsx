import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';

const W = 1200;
const H = 630;

/** Branded share card: /og?title=...&eyebrow=... Falls back to the static default PNG if rendering fails. */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get('title') ?? 'GreyNod Labs').replace(/\s+/g, ' ').slice(0, 110);
  const eyebrow = (searchParams.get('eyebrow') ?? 'Cybersecurity · Web Development').slice(0, 40);
  const size = title.length > 70 ? 54 : title.length > 40 ? 64 : 76;

  try {
    const logo = await readFile(path.join(process.cwd(), 'public/brand/greynod-logo.png'));
    const mark = await readFile(path.join(process.cwd(), 'public/brand/greynod-mark.png'));
    const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;
    const markSrc = `data:image/png;base64,${mark.toString('base64')}`;
    return new ImageResponse(
      (
        <div style={{ width: W, height: H, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 72px', background: 'linear-gradient(135deg,#0C0D14,#17132f)', color: '#fff', position: 'relative', fontFamily: 'sans-serif' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={300} height={325} alt="" style={{ position: 'absolute', right: 70, top: 90, opacity: 0.2 }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={220} height={109} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 900 }}>
            <div style={{ fontSize: 24, letterSpacing: 6, color: '#cfc6ff', textTransform: 'uppercase', marginBottom: 20, display: 'flex' }}>{eyebrow}</div>
            <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.05, display: 'flex' }}>{title}</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#b9bacb' }}>
            <span>greynodlabs.com</span>
            <span style={{ letterSpacing: 3, fontSize: 22 }}>SECURE • ASSESS • ADVANCE</span>
          </div>
        </div>
      ),
      { width: W, height: H, headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400' } },
    );
  } catch {
    const fallback = await readFile(path.join(process.cwd(), 'public/images/og/greynodlabs-default.png'));
    return new Response(new Uint8Array(fallback), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=3600' } });
  }
}
