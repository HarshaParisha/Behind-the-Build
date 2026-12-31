import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const size = { width: 128, height: 128 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

export default async function Icon() {
  const mark = await readFile(path.join(process.cwd(), 'public', 'white.png'));
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#c8041c',
        width: 128,
        height: 128,
        borderRadius: 28,
      }}
    >
      <div
        style={{ display: 'flex', overflow: 'hidden', width: 64, height: 92, position: 'relative' }}
      >
        {/* ImageResponse embeds raw image bytes without a browser or image optimizer. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          width={438}
          height={191}
          src={'data:image/png;base64,' + mark.toString('base64')}
          style={{ position: 'absolute', left: 0, top: 0 }}
        />
      </div>
    </div>,
    size,
  );
}
