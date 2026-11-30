import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { chromium } from 'playwright';

const appUrl = 'http://127.0.0.1:5173';
const outputDir = fileURLToPath(new URL('../docs/imagens/', import.meta.url));
const viewport = { width: 1440, height: 960 };

async function waitForServer(url, timeoutMs = 30_000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // O Vite ainda pode estar iniciando.
    }
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw new Error(`O servidor não respondeu em ${url}.`);
}

async function main() {
  await mkdir(outputDir, { recursive: true });
  const server = spawn('npm', ['run', 'dev', '--', '--host', '127.0.0.1'], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  let browser;
  try {
    await waitForServer(appUrl);
    browser = await chromium.launch();
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    await page.goto(appUrl, { waitUntil: 'networkidle' });

    const preview = page.locator('#canvasWrap');
    const shapes = [
      ['round', 'preview-2d-espiral.png'],
      ['square', 'preview-2d-quadrado.png'],
      ['snake', 'preview-2d-cobrinha.png'],
    ];

    for (const [shape, filename] of shapes) {
      await page.locator(`.profile[data-shape="${shape}"]`).click();
      await page.waitForTimeout(250);
      await preview.screenshot({ path: join(outputDir, filename) });
    }

    await page.locator('#buildBtn').click();
    await page.locator('#three-root:not([hidden])').waitFor({ state: 'visible', timeout: 15_000 });
    await page.waitForTimeout(1_000);
    await preview.screenshot({ path: join(outputDir, 'preview-3d.png') });
  } finally {
    await browser?.close();
    server.kill();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
