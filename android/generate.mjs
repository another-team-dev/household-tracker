// Writes the Android project (a Trusted Web Activity shell around the web app) from twa-manifest.json.
// Usage: node generate.mjs <output folder> [base URL of a local copy of app/, e.g. http://localhost:8000/]
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { TwaManifest, TwaGenerator, ConsoleLog } = require('@bubblewrap/core');

const here = path.dirname(fileURLToPath(import.meta.url));
const [out, iconBase] = process.argv.slice(2);
if (!out) { console.error('usage: node generate.mjs <output folder> [icon base URL]'); process.exit(2); }

const manifest = await TwaManifest.fromFile(path.join(here, 'twa-manifest.json'));
if (iconBase) {
  // A local run (no access to the live site): take the icons and the web manifest from a local copy of app/.
  for (const key of ['iconUrl', 'maskableIconUrl']) manifest[key] = iconBase + manifest[key].split('/app/')[1];
  manifest.webManifestUrl = new URL(iconBase + 'manifest.webmanifest');
}
const problem = manifest.validate();
if (problem) { console.error('twa-manifest.json: ' + problem); process.exit(1); }
await new TwaGenerator().createTwaProject(path.resolve(out), manifest, new ConsoleLog('generate'));
console.log(`Android project for ${manifest.packageId} ${manifest.appVersionName} (${manifest.appVersionCode}) written to ${out}`);
