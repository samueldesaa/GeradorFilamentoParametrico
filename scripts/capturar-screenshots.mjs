import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { chromium } from 'playwright';

const appPort = 4173;
const appUrl = `http://127.0.0.1:${appPort}`;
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

async function setBed(page, width, height) {
  await page.locator('#bedW').fill(String(width));
  await page.locator('#bedH').fill(String(height));
  await page.locator('#bedH').press('Tab');
  await page.waitForTimeout(300);
}

async function capture2D(page, filename) {
  await page.waitForTimeout(250);
  await page.locator('#canvasWrap').screenshot({ path: join(outputDir, filename) });
}

async function captureShape(page, shape, filename) {
  await page.locator(`.profile[data-shape="${shape}"]`).click();
  await capture2D(page, filename);
}

async function capture3D(page, filename) {
  await page.locator('#buildBtn').click();
  await page.locator('#three-root:not([hidden])').waitFor({ state: 'visible', timeout: 15_000 });
  await page.waitForTimeout(1_000);
  await page.locator('#canvasWrap').screenshot({ path: join(outputDir, filename) });
  await page.locator('#backBtn').click();
}

async function main() {
  await mkdir(outputDir, { recursive: true });
  const viteBin = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));
  const server = spawn(process.execPath, [viteBin, '--host', '127.0.0.1', '--port', String(appPort), '--strictPort'], {
    stdio: 'inherit',
  });

  let browser;
  try {
    await waitForServer(appUrl);
    browser = await chromium.launch();
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    await page.goto(appUrl, { waitUntil: 'networkidle' });

    for (const [shape, filename] of [
      ['round', 'preview-2d-espiral.png'],
      ['square', 'preview-2d-quadrado.png'],
      ['snake', 'preview-2d-cobrinha.png'],
    ]) {
      await captureShape(page, shape, filename);
    }
    await capture3D(page, 'preview-3d.png');

    await setBed(page, 300, 200);
    for (const [shape, filename] of [
      ['round', 'preview-2d-espiral-retangular.png'],
      ['square', 'preview-2d-quadrado-retangular.png'],
      ['snake', 'preview-2d-cobrinha-retangular.png'],
    ]) {
      await captureShape(page, shape, filename);
    }
    await capture3D(page, 'preview-3d-retangular.png');
  } finally {
    await browser?.close();
    server.kill();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
