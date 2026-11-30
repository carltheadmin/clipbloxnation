import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('artifacts', { recursive: true });
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const reports = [];
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const audit = async (state, include) => {
      const result = await page.evaluate(async (scope) => {
        const options = { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } };
        const results = await window.axe.run(scope || document, options);
        return { violations: results.violations.map((item) => ({ id: item.id, impact: item.impact, description: item.description, nodes: item.nodes.map((node) => ({ target: node.target, summary: node.failureSummary, html: node.html })) })), incomplete: results.incomplete.map((item) => item.id) };
      }, include);
      reports.push({ width, state, ...result });
      console.log(JSON.stringify({ width, state, ...result }, null, 2));
    };
    await audit('page');
    await page.locator('.lesson-start').first().click();
    await audit('lesson-dialog', '.lesson-dialog');
    await page.getByRole('button', { name: 'Close tutorial', exact: true }).click();
    if (width === 390) {
      await page.getByRole('button', { name: 'Open navigation menu' }).click();
      await audit('mobile-navigation', '.mobile-drawer');
    }
    await page.close();
  }
} finally {
  writeFileSync('artifacts/accessibility-report.json', JSON.stringify(reports, null, 2));
  await browser.close();
}
const violationCount = reports.reduce((sum, report) => sum + report.violations.length, 0);
console.log('Total accessibility violations:', violationCount);
if (violationCount > 0) process.exitCode = 1;
