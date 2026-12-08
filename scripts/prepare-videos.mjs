import { createWriteStream, existsSync } from 'node:fs';
import { rename, rm } from 'node:fs/promises';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

// Pin the committed media so Railway can fetch it during build instead of
// sending large videos through the CLI upload request.
const revision = 'dc174c0';
for (const name of ['seven-handbag-walks-4k.mp4', 'seven-handbag-walks-1080p.mp4']) {
  const target = new URL(`../public/assets/videos/${name}`, import.meta.url);
  if (existsSync(target)) continue;
  const temporary = new URL(`${target.href}.download`);
  try {
    const response = await fetch(`https://raw.githubusercontent.com/maximprysyazhnikov/craftbagsait/${revision}/public/assets/videos/${name}`, { signal: AbortSignal.timeout(180000) });
    if (!response.ok || !response.body) throw new Error(`Unable to fetch ${name}: ${response.status}`);
    await pipeline(Readable.fromWeb(response.body), createWriteStream(temporary));
    await rename(temporary, target);
    console.log(`Prepared ${name}`);
  } catch (error) {
    await rm(temporary, { force: true });
    throw error;
  }
}
