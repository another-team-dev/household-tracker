// Writes the Android project (a Trusted Web Activity shell around the web app) from twa-manifest.json.
// Usage: node generate.mjs <output folder> [base URL of a local copy of app/, e.g. http://localhost:8000/]
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { TwaManifest, TwaGenerator, ConsoleLog } = require('@bubblewrap/core');

const here = path.dirname(fileURLToPath(import.meta.url));
const [out, iconBase] = process.argv.slice(2);
if (!out) { console.error('usage: node generate.mjs <output folder> [icon base URL]'); process.exit(2); }

const manifest = await TwaManifest.fromFile(path.join(here, 'twa-manifest.json'));
if (iconBase) {
  // A local run (no access to the live site): take the icons and the web manifest from a local copy of app/.
  for (const key of ['iconUrl', 'maskableIconUrl', 'monochromeIconUrl'].filter((k) => manifest[k])) manifest[key] = iconBase + manifest[key].split('/app/')[1];
  manifest.webManifestUrl = new URL(iconBase + 'manifest.webmanifest');
}
const problem = manifest.validate();
if (problem) { console.error('twa-manifest.json: ' + problem); process.exit(1); }
await new TwaGenerator().createTwaProject(path.resolve(out), manifest, new ConsoleLog('generate'));

// The app's name in other system languages: Android picks values-<language>/strings.xml when the phone uses that language.
const names = JSON.parse(fs.readFileSync(path.join(here, 'names.json'), 'utf8'));
const xml = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/'/g, "\\'");
for (const [language, n] of Object.entries(names)) {
  if (language.startsWith('_')) continue;
  const dir = path.join(path.resolve(out), 'app/src/main/res', `values-${language}`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'strings.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <string name="appName">${xml(n.name)}</string>\n    <string name="launcherName">${xml(n.launcherName)}</string>\n</resources>\n`);
  console.log(`Name for system language "${language}": ${n.launcherName}`);
}
// Which browser shows the app. The library takes the phone's default browser. On 13 Dec 2026 Samsung Internet 31 did not
// keep the notification permission, while Chrome on the same phone did, so the shell asks for Chrome when it is
// installed and turned on, and otherwise does what the library does (default browser, then any browser that can).
const PREFERRED_BROWSER = 'com.android.chrome';
const launcher = path.join(path.resolve(out), 'app/src/main/java', ...manifest.packageId.split('.'), 'LauncherActivity.java');
const java = fs.readFileSync(launcher, 'utf8'), anchor = '    @Override\n    protected Uri getLaunchingUrl() {';
if (!java.includes(anchor)) { console.error('LauncherActivity.java has changed: the place for the browser choice was not found'); process.exit(1); }
fs.writeFileSync(launcher, java.replace(anchor, `    @Override
    protected com.google.androidbrowserhelper.trusted.TwaLauncher createTwaLauncher() {
        try {
            if (getPackageManager().getApplicationInfo("${PREFERRED_BROWSER}", 0).enabled) {
                return new com.google.androidbrowserhelper.trusted.TwaLauncher(this, "${PREFERRED_BROWSER}");
            }
        } catch (android.content.pm.PackageManager.NameNotFoundException notInstalled) {
            // no Chrome on this phone: the usual choice below
        }
        return super.createTwaLauncher();
    }

${anchor}`));
// Android 11 and later hide other apps unless the manifest names them.
const androidManifest = path.join(path.resolve(out), 'app/src/main/AndroidManifest.xml');
const xmlText = fs.readFileSync(androidManifest, 'utf8'), app = xmlText.indexOf('<application');
if (app < 0) { console.error('AndroidManifest.xml has no <application>'); process.exit(1); }
fs.writeFileSync(androidManifest, `${xmlText.slice(0, app)}<queries>\n        <package android:name="${PREFERRED_BROWSER}" />\n    </queries>\n\n    ${xmlText.slice(app)}`);
console.log(`Preferred browser: ${PREFERRED_BROWSER} (falls back to the default browser)`);
console.log(`Android project for ${manifest.packageId} ${manifest.appVersionName} (${manifest.appVersionCode}) written to ${out}`);
