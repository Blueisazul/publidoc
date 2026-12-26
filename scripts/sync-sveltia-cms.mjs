import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const SVELTIA_VERSION = '0.266.0';
export const SVELTIA_SOURCE_URL = `https://unpkg.com/@sveltia/cms@${SVELTIA_VERSION}/dist/sveltia-cms.js`;
export const SVELTIA_LICENSE_URL = `https://unpkg.com/@sveltia/cms@${SVELTIA_VERSION}/LICENSE.txt`;
export const EXPECTED_SHA384 = 'sha384-MvIc9V6dpnf1+8gMj6610BmYWClYbpAyg810CA5ad7jCJmLlpGsOZTJOpOewp0wn';

const VENDOR_DIR = path.resolve(process.cwd(), 'public', 'admin', 'vendor');
const TARGET_BUNDLE = path.join(VENDOR_DIR, 'sveltia-cms.js');
const TARGET_LICENSE = path.join(VENDOR_DIR, 'LICENSE.sveltia-cms.txt');

function computeSha384(buffer) {
  return `sha384-${crypto.createHash('sha384').update(buffer).digest('base64')}`;
}

async function downloadAndVerify() {
  fs.mkdirSync(VENDOR_DIR, { recursive: true });
  console.log(`Downloading @sveltia/cms@${SVELTIA_VERSION} from ${SVELTIA_SOURCE_URL}...`);
  const res = await fetch(SVELTIA_SOURCE_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch Sveltia CMS bundle: HTTP ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const actualHash = computeSha384(buf);
  if (actualHash !== EXPECTED_SHA384) {
    throw new Error(
      `SHA-384 mismatch for @sveltia/cms@${SVELTIA_VERSION}!\nExpected: ${EXPECTED_SHA384}\nActual:   ${actualHash}`
    );
  }
  fs.writeFileSync(TARGET_BUNDLE, buf);
  console.log(`✓ Saved ${TARGET_BUNDLE} (${buf.length} bytes, ${actualHash})`);

  const licRes = await fetch(SVELTIA_LICENSE_URL);
  if (licRes.ok) {
    const licText = await licRes.text();
    fs.writeFileSync(TARGET_LICENSE, licText.replace(/\r\n/g, '\n'), 'utf-8');
    console.log(`✓ Saved ${TARGET_LICENSE}`);
  } else {
    const fallbackNotice = `Sveltia CMS v${SVELTIA_VERSION} — MIT License\nSource: https://github.com/sveltia/sveltia-cms\n`;
    fs.writeFileSync(TARGET_LICENSE, fallbackNotice, 'utf-8');
    console.log(`✓ Saved fallback license notice to ${TARGET_LICENSE}`);
  }
}

function verifyLocal() {
  if (!fs.existsSync(TARGET_BUNDLE)) {
    throw new Error(`Missing local Sveltia CMS bundle: ${TARGET_BUNDLE}`);
  }
  if (!fs.existsSync(TARGET_LICENSE)) {
    throw new Error(`Missing Sveltia CMS license notice: ${TARGET_LICENSE}`);
  }
  const buf = fs.readFileSync(TARGET_BUNDLE);
  const actualHash = computeSha384(buf);
  if (actualHash !== EXPECTED_SHA384) {
    throw new Error(
      `Integrity check failed for ${TARGET_BUNDLE}!\nExpected: ${EXPECTED_SHA384}\nActual:   ${actualHash}`
    );
  }
  console.log(`✓ Verified local @sveltia/cms@${SVELTIA_VERSION} (${buf.length} bytes, ${actualHash})`);
}

const args = process.argv.slice(2);
if (args.includes('--download')) {
  await downloadAndVerify();
} else if (args.includes('--verify') || args.length === 0) {
  verifyLocal();
} else {
  console.error('Usage: node scripts/sync-sveltia-cms.mjs [--verify | --download]');
  process.exit(1);
}
