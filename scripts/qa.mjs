import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('artifacts', { recursive: true });
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
const report = { checks: [], widths: [], overflows: [], errors };
const pass = (name) => { report.checks.push(name); console.log(`PASS ${name}`); };
const url = 'http://127.0.0.1:4173/';

try {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.title(), 'CLIPBLOX — Roblox Clipping Network');
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await page.locator('img.brand-image').first().evaluate((image) => image.complete && image.naturalWidth > 0), true);
  pass('Homepage, title, local fonts, and official logo load');
  await page.screenshot({ path: 'artifacts/desktop-hero.png' });
  await page.screenshot({ path: 'artifacts/desktop-full.png', fullPage: true });

  for (const width of [1440, 1280, 1024, 900, 768, 640, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(80);
    const sizes = await page.evaluate(() => {
      const elements = [...document.querySelectorAll('h1,h2,h3,h4,.brand,.button,.category-button,.header-inner,.network-strip-inner')];
      return {
        pageWidth: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
        clipped: elements.filter((el) => !el.closest('.faq-item') && el.getBoundingClientRect().width > 0 && el.scrollWidth > el.clientWidth + 3).map((el) => ({ tag: el.tagName, class: el.className, text: el.textContent.slice(0, 75), width: el.clientWidth, content: el.scrollWidth })),
      };
    });
    report.widths.push({ width, ...sizes });
    if (sizes.pageWidth > width || sizes.clipped.length) report.overflows.push({ width, ...sizes });
  }
  console.log('WIDTH REPORT', JSON.stringify(report.widths, null, 2));
  assert.equal(report.overflows.length, 0, 'No horizontal overflow or clipped headings at any tested viewport');
  await page.setViewportSize({ width: 1440, height: 1000 });

  for (const id of ['about', 'tutorials', 'campaigns', 'portfolio', 'brands']) {
    await page.locator(`.desktop-nav a[href="#${id}"]`).click();
    await page.waitForTimeout(120);
    assert.equal(await page.locator(`.desktop-nav a[href="#${id}"]`).getAttribute('aria-current'), 'location');
    const rect = await page.locator(`#${id}`).evaluate((el) => ({ top: el.getBoundingClientRect().top, header: document.querySelector('header').getBoundingClientRect().bottom }));
    assert.ok(rect.top >= rect.header - 1, `${id} anchor is below header`);
  }
  pass('Desktop navigation, active section indicator, and anchor offsets');

  await page.locator('.desktop-nav a[href="#tutorials"]').click();
  for (const [index, count] of [[0, 5], [1, 6], [2, 4], [3, 5]]) {
    await page.locator('.category-button').nth(index).click();
    assert.equal(await page.locator('.lesson-card').count(), count);
  }
  pass('All four tutorial chapters expose all 20 lessons');
  await page.getByLabel('Search all tutorials').fill('captions');
  assert.ok(await page.locator('.lesson-card').count() > 0);
  await page.getByLabel('Search all tutorials').fill('a-topic-that-does-not-exist');
  assert.equal(await page.locator('.lesson-card').count(), 0);
  assert.equal(await page.locator('.search-empty').isVisible(), true);
  await page.getByRole('button', { name: 'CLEAR SEARCH', exact: true }).click();
  assert.equal(await page.locator('.lesson-card').count(), 5);
  pass('Tutorial search, empty state, and clear search');

  await page.locator('.category-button').first().click();
  await page.locator('.lesson-start').first().click();
  assert.equal(await page.locator('.lesson-dialog').isVisible(), true);
  assert.equal(await page.locator('#lesson-title').innerText(), 'What Is Clipping?');
  assert.equal(await page.locator('.lesson-steps li').count(), 3);
  await page.getByRole('button', { name: 'Mark as complete', exact: true }).click();
  assert.equal(await page.getByRole('button', { name: 'Lesson completed', exact: true }).getAttribute('aria-pressed'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.lesson-dialog').isVisible(), false);
  assert.equal(await page.evaluate(() => document.body.style.overflow), '');
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.locator('.learning-progress [role="progressbar"]').getAttribute('aria-valuenow'), '1');
  pass('Lesson dialog, completion, Escape, scroll unlock, and reload persistence');

  await page.locator('.lesson-start').first().click();
  for (let index = 0; index < 20; index++) {
    assert.equal(await page.locator('.lesson-steps li').count(), 3);
    assert.ok((await page.locator('#lesson-title').innerText()).length > 5);
    await page.locator('.lesson-completion-row > .button').click();
  }
  assert.equal(await page.locator('.lesson-dialog').isVisible(), false);
  assert.equal(await page.locator('.learning-progress [role="progressbar"]').getAttribute('aria-valuenow'), '20');
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.locator('.learning-progress [role="progressbar"]').getAttribute('aria-valuenow'), '20');
  pass('Complete 20-lesson learning path end to end; final progress persists');
  await page.evaluate(() => localStorage.removeItem('clipblox-learning-progress-v1'));
  await page.reload({ waitUntil: 'networkidle' });

  await page.locator('.desktop-nav a[href="#portfolio"]').click();
  assert.equal(await page.locator('.project-card').count(), 2);
  await page.locator('.portfolio-filters button').filter({ hasText: 'Creator clips' }).click();
  assert.equal(await page.locator('.project-card').count(), 0);
  assert.equal(await page.locator('.portfolio-empty').isVisible(), true);
  await page.locator('.portfolio-filters button').filter({ hasText: 'Campaigns' }).click();
  assert.equal(await page.locator('.project-card').count(), 2);
  await page.locator('.portfolio-filters button').filter({ hasText: 'All work' }).click();
  pass('Portfolio filters and honest empty creator-clip archive');

  await page.locator('#faq-question-1').click();
  assert.equal(await page.locator('#faq-question-1').getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('#faq-question-0').getAttribute('aria-expanded'), 'false');
  await page.locator('#faq-question-1').click();
  assert.equal(await page.locator('#faq-question-1').getAttribute('aria-expanded'), 'false');
  pass('FAQ expands and collapses with synchronized accessible state');

  const hrefs = await page.locator('a[href]').evaluateAll((anchors) => anchors.map((a) => ({ href: a.getAttribute('href'), target: a.target, rel: a.rel })));
  for (const link of hrefs.filter((link) => link.href.startsWith('http'))) {
    assert.equal(link.target, '_blank');
    assert.ok(link.rel.includes('noopener') && link.rel.includes('noreferrer'));
  }
  for (const destination of ['https://discord.gg/Z5Gt5Rvgd9', 'https://whop.com/clipbloxnation', 'https://www.tiktok.com/@clipblox.agency', 'https://youtube.com/@clipbloxagency?si=A2mg0I0-7TKgLfss', 'https://x.com/clipbloxnation', 'mailto:clipbloxnation@gmail.com', 'https://clipblox-business-portfolio.vercel.app/']) {
    assert.ok(hrefs.some((link) => link.href === destination), `Official destination present: ${destination}`);
  }
  assert.ok(!hrefs.some((link) => link.href.includes('instagram.com')), 'Instagram channel is removed from social links and footer');
  pass('Official destinations, safe external-link attributes, and Instagram channel removal');

  await context.route('https://discord.gg/Z5Gt5Rvgd9', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>Discord destination test</title>' }));
  await context.route('https://whop.com/clipbloxnation', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>Whop destination test</title>' }));
  for (const [selector, destination] of [['.hero-actions .button-primary', 'https://discord.gg/Z5Gt5Rvgd9'], ['.hero-actions .button-secondary', 'https://whop.com/clipbloxnation']]) {
    const popupEvent = page.waitForEvent('popup');
    await page.locator(selector).click();
    const popup = await popupEvent;
    await popup.waitForLoadState();
    assert.equal(popup.url(), destination);
    await popup.close();
  }
  pass('Hero Discord and Whop buttons open the correct destinations in new tabs');

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const mobilePage = await mobile.newPage();
  mobilePage.on('pageerror', (error) => errors.push(error.message));
  await mobilePage.goto(url, { waitUntil: 'networkidle' });
  const mobileHeadlineLines = await mobilePage.locator('h1').evaluate((el) => Math.round(el.clientHeight / parseFloat(getComputedStyle(el).lineHeight)));
  assert.equal(mobileHeadlineLines, 4, 'Mobile headline has four intentional lines without an empty line');
  const mobileCtaHeight = await mobilePage.locator('.header-discord').evaluate((el) => el.getBoundingClientRect().height);
  assert.ok(mobileCtaHeight <= 40, 'Mobile Discord CTA stays on one line');
  await mobilePage.screenshot({ path: 'artifacts/mobile-hero.png' });
  await mobilePage.screenshot({ path: 'artifacts/mobile-full.png', fullPage: true });
  await mobilePage.getByRole('button', { name: 'Open navigation menu' }).click();
  assert.equal(await mobilePage.locator('.mobile-drawer').isVisible(), true);
  await mobilePage.screenshot({ path: 'artifacts/mobile-drawer.png' });
  await mobilePage.locator('.mobile-nav-links a[href="#tutorials"]').click();
  assert.equal(await mobilePage.locator('.mobile-drawer').isVisible(), false);
  assert.equal(await mobilePage.evaluate(() => document.body.style.overflow), '');
  await mobilePage.locator('.lesson-start').first().click();
  assert.equal(await mobilePage.locator('.lesson-dialog').isVisible(), true);
  await mobilePage.screenshot({ path: 'artifacts/mobile-lesson.png' });
  await mobilePage.locator('.lesson-completion-row > .button').click();
  assert.equal(await mobilePage.locator('#lesson-title').innerText(), 'How Does ClipBlox Work?');
  await mobilePage.getByRole('button', { name: 'Close tutorial', exact: true }).click();
  assert.equal(await mobilePage.locator('.lesson-dialog').isVisible(), false);
  await mobilePage.getByRole('button', { name: 'Open navigation menu' }).click();
  await mobilePage.keyboard.press('Escape');
  assert.equal(await mobilePage.locator('.mobile-drawer').isVisible(), false);
  await mobilePage.getByRole('button', { name: 'Open navigation menu' }).click();
  await mobilePage.locator('.drawer-top .brand').click();
  assert.equal(await mobilePage.locator('.mobile-drawer').isVisible(), false);
  assert.equal(await mobilePage.evaluate(() => document.body.style.overflow), '');
  pass('Mobile drawer, logo-home navigation, lesson progression, close, and Escape');
  await mobile.close();

  assert.deepEqual(errors, []);
  pass('No browser console errors or runtime exceptions');
} finally {
  writeFileSync('artifacts/qa-report.json', JSON.stringify(report, null, 2));
  await browser.close();
}
console.log('QA COMPLETE', report.checks.length, 'checks;', report.overflows.length, 'viewport overflow findings');
