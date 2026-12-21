import puppeteer from '/tmp/arthaloan-ui-tools/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import fs from 'node:fs';

const baseUrl = process.env.ARTHALOAN_URL ?? 'http://localhost:8080';
const outputDir = 'docs/screenshots';

fs.mkdirSync(outputDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });

async function clickNav(label) {
  await page.waitForFunction((text) => {
    return Array.from(document.querySelectorAll('button.nav-item'))
      .some((button) => button.textContent?.replace(/\s+/g, ' ').includes(text));
  }, {}, label);
  await page.evaluate((text) => {
    const button = Array.from(document.querySelectorAll('button.nav-item'))
      .find((candidate) => candidate.textContent?.replace(/\s+/g, ' ').includes(text));
    button?.click();
  }, label);
  await new Promise((resolve) => setTimeout(resolve, 1200));
}

async function capture(name) {
  await page.screenshot({
    path: `${outputDir}/${name}.png`,
    fullPage: true,
  });
}

await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 30_000 });
await page.waitForSelector('h1');
await capture('01-overview');

await clickNav('Risk monitoring');
await page.waitForSelector('h1');
await capture('02-risk-monitoring');

await clickNav('Loan portfolio');
await page.waitForSelector('table');
await capture('03-loan-portfolio');

await page.evaluate(() => {
  const button = Array.from(document.querySelectorAll('button.open-link'))
    .find((candidate) => candidate.getAttribute('aria-label') === 'Open loan LN-002');
  button?.click();
});
await page.waitForFunction(() => document.querySelector('h1')?.textContent?.includes('LN-002'), { timeout: 30_000 });
await new Promise((resolve) => setTimeout(resolve, 1200));
await capture('04-loan-detail');

await clickNav('Collections');
await page.waitForSelector('table.collection-table');
await capture('05-collections');

await clickNav('Analytics assistant');
await page.evaluate(() => {
  const button = Array.from(document.querySelectorAll('.assistant-prompts button'))
    .find((candidate) => candidate.textContent?.includes('Top PAR 30 segment'));
  button?.click();
});
await page.waitForSelector('#assistant-question');
await page.click('.assistant-composer .primary-button');
await page.waitForSelector('.assistant-answer', { timeout: 30_000 });
await capture('06-analytics-assistant');

await clickNav('Knowledge RAG');
await page.waitForSelector('#rag-question');
await page.evaluate(() => {
  const input = document.querySelector('#rag-question');
  if (input) {
    input.value = 'How is PAR 30 calculated?';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }
});
await page.click('.rag-question-panel .primary-button');
await page.waitForSelector('.rag-source-list', { timeout: 30_000 });
await capture('07-knowledge-rag');

await clickNav('MCP tools');
await page.waitForSelector('.mcp-tool-card', { timeout: 30_000 });
await page.evaluate(() => {
  const card = Array.from(document.querySelectorAll('.mcp-tool-card'))
    .find((candidate) => candidate.textContent?.includes('get_loan_snapshot'));
  const button = card?.querySelector('.mcp-call-button');
  button?.click();
});
await page.waitForSelector('.mcp-result-panel', { timeout: 30_000 });
await capture('08-mock-mcp');

await clickNav('Ollama');
await page.waitForSelector('h1');
await new Promise((resolve) => setTimeout(resolve, 1200));
await capture('09-ollama');

await browser.close();
