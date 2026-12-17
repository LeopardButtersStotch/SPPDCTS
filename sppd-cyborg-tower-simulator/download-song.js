import fs from 'fs';
import path from 'path';

const publicDir = path.join(process.cwd(), 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const dest = path.join(publicDir, 'the_traveler.mp3');

// Check if file is already successfully downloaded (> 2MB to be safe for a full mp3)
if (fs.existsSync(dest) && fs.statSync(dest).size > 2 * 1024 * 1024) {
  console.log('the_traveler.mp3 already downloaded.');
  process.exit(0);
}

// Order of preference for downloading
const sources = [
  'https://audio.ngfiles.com/69000/69742_The-Traveler.mp3',
  'https://audio.ngfiles.com/69000/69742_the-traveler.mp3',
  'https://audio.ngfiles.com/69000/69742_The_Traveler.mp3',
  'https://audio.ngfiles.com/69000/69742_the_traveler.mp3',
  'https://www.newgrounds.com/audio/download/69742'
];

async function download(url) {
  console.log(`Downloading from ${url}...`);
  const response = await fetch(url, {
    headers: {
      'Referer': 'https://www.newgrounds.com/',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  fs.writeFileSync(dest, Buffer.from(arrayBuffer));
  console.log(`Saved file to ${dest}`);
}

async function run() {
  for (const src of sources) {
    try {
      await download(src);
      const stats = fs.statSync(dest);
      // Newgrounds song should be at least ~2MB for standard quality. If it's too small, it's a talking hotlink block.
      if (stats.size > 2 * 1024 * 1024) {
        console.log(`Success! Downloaded file size: ${stats.size} bytes (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
        process.exit(0);
      } else {
        console.warn(`Downloaded file size is only ${stats.size} bytes. This is likely a hotlink block talking response. Skipping to next source.`);
      }
    } catch (e) {
      console.warn(`Source ${src} failed:`, e.message);
    }
  }

  console.error("All Newgrounds mirrors failed or returned placeholder/hotlink warnings. Using a high-quality electronic fallback track.");
  try {
    await download('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    console.log("Successfully downloaded fallback electronic track.");
  } catch (e) {
    console.error("Ultimate fallback download failed too:", e);
    process.exit(1);
  }
}

run();
