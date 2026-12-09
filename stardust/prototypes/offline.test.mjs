import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import test from 'node:test';
import { load } from 'cheerio';
import { pathToFileURL } from 'node:url';

const slugs = ['index', 'side-effects', 'sleep-apnea', 'support-resources', 'weight'];
const norm = (text) => text.replace(/\s+/g, ' ').trim();
const checks = [];
const counter = (items) => {
  const result = new Map();
  for (const item of items) result.set(item, (result.get(item) || 0) + 1);
  return result;
};
const records = ($, selector) => $(selector).toArray().map((el) => norm($(el).text())).filter(Boolean);

test('all captured medical text, paragraph boundaries, headings, and meaningful links are retained', async () => {
  for (const slug of slugs) {
    const source = load(await readFile(`stardust/current/pages/${slug}.html`, 'utf8'));
    const target = load(await readFile(`stardust/prototypes/${slug}-proposed.html`, 'utf8'));
    source('script,style,svg').remove();
    target('[aria-hidden],.replica-icon').remove();
    assert.equal(norm(target('.replica-safety').text()), norm(source('.isi-wrapper').text()), `${slug}: complete safety/ISI copy and order`);
    for (const [sourceSelector, targetSelector] of [
      ['main p', 'main p'],
      ['main li:not([role="option"]):not([role="presentation"])', 'main li, main .replica-card, main .replica-accordion details'],
      ['main .tabs button', 'main [role="tab"]'],
      ['main h1,main h2,main h3,main h4,main h5,main h6', 'main h1,main h2,main h3,main h4,main h5,main h6'],
    ]) {
      const expected = counter(records(source, sourceSelector));
      const actual = counter(records(target, targetSelector));
      for (const [text, count] of expected) assert.ok((actual.get(text) || 0) >= count, `${slug}: lost ${sourceSelector}: ${text.slice(0, 100)}`);
    }
    const expectedLinks = counter(source('main a[href]').toArray()
      .filter((a) => norm(source(a).text()))
      .map((a) => `${source(a).attr('href')}|${norm(source(a).text())}`));
    const actualLinks = counter(target('main a[data-source-href]').toArray()
      .map((a) => `${target(a).attr('data-source-href')}|${norm(target(a).text())}`));
    for (const [link, count] of expectedLinks) {
      if (link.includes('Skip to tab content')) continue;
      assert.ok((actualLinks.get(link) || 0) >= count, `${slug}: lost link ${link.slice(0, 140)}`);
    }
    assert.equal(target('.replica-demo').text(), 'Demo replica, not the official Zepbound site');
    assert.equal(target('script[src]').length, 1);
    assert.ok(!/\.woff2|data:font|@font-face/.test(target.html()), `${slug}: captured fonts prohibited`);
    for (const variant of ['primary', 'secondary']) {
      assert.deepEqual(records(target, `.replica-highlight-${variant}`),
        records(source, `.pb-highlight-color-${variant}`), `${slug}: preserve inline ${variant} highlights`);
    }
    assert.equal(target('.replica-photo-banner').length, source('.primary-hero .hero').length, `${slug}: preserve all photo-banner variants`);
    assert.equal(target('.replica-card-picture').length, source('.cards-wrapper picture').length, `${slug}: preserve responsive card pictures`);
    target('main > section[data-local-background]').each((i, section) => {
      const style = target(section).attr('style');
      assert.equal(target(section).find('[data-local-background]').toArray()
        .filter((child) => target(child).attr('style') === style).length, 0,
      `${slug}: section background must not be duplicated on an extracted root wrapper`);
    });
    const chrome = JSON.parse(await readFile('stardust/current/_brand-evidence.json', 'utf8'));
    const footer = load(chrome.chrome.find((entry) => entry.selector === 'document unex-footer::shadow').html);
    footer('script,style,svg').remove();
    const footerText = target('.replica-footer').text().replace(/\s+/g, '');
    footer('*').contents().each((i, node) => {
      if (node.type === 'text' && node.data.trim()) {
        assert.ok(footerText.includes(node.data.replace(/\s+/g, '')), `${slug}: missing footer copy`);
      }
    });
    checks.push({ slug, contentPreserved: true, safetyPreserved: true });
  }
});

test('original saved extraction inputs remain byte-for-byte unchanged', async () => {
  const inputs = JSON.parse(await readFile('stardust/replica/saved-inputs.json', 'utf8'));
  for (const [file, hash] of Object.entries(inputs.sha256)) {
    assert.equal(createHash('sha256').update(await readFile(file)).digest('hex'), hash, file);
  }
});

test('local-only rendering and native interactions at both widths, without outbound requests or fonts', async () => {
  const base = process.env.PROTOTYPE_BASE || 'http://127.0.0.1:8791';
  const { openBrowser, newLiveContext, gotoLive } = await import(pathToFileURL('stardust/scripts/stardust/browser.mjs').href);
  assert.equal(process.env.STARDUST_STEALTH, '0', 'Automation hiding must be disabled');
  const browser = await openBrowser({ mode: 'plain', launchOptions: { headless: true } });
  const cdp = await browser.newBrowserCDPSession();
  const { userAgent } = await cdp.send('Browser.getVersion');
  await cdp.detach();
  const results = [];
  try {
    for (const width of [1440, 360]) {
      const context = await newLiveContext(browser, {
        viewport: { width, height: 900 }, ua: userAgent, storageState: { cookies: [], origins: [] },
      });
      const outbound = [];
      await context.route('**/*', (route) => {
        const url = new URL(route.request().url());
        if (url.hostname !== '127.0.0.1') {
          outbound.push(url.href);
          return route.abort();
        }
        return route.fallback();
      });
      for (const slug of slugs) {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        page.on('console', (message) => {
          if (message.type() === 'error') errors.push(message.text());
        });
        await gotoLive(page, `${base}/${slug}-proposed.html`, { solveWindow: false });
        await page.evaluate(async () => {
          document.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });
          await Promise.all([...document.images].map((img) => img.decode()));
        });
        const local = await page.evaluate(() => ({
          width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
          fonts: document.fonts.size, demo: document.querySelector('.replica-demo').textContent,
          brokenImages: [...document.images].filter((img) => !img.complete || !img.naturalWidth).length,
          duplicateIds: [...document.querySelectorAll('[id]')].map((el) => el.id)
            .filter((id, i, ids) => ids.indexOf(id) !== i),
          storage: localStorage.length + sessionStorage.length,
          webdriver: navigator.webdriver, userAgent: navigator.userAgent,
        }));
        assert.ok(local.scrollWidth <= width, `${slug}@${width}: overflow ${local.scrollWidth}`);
        assert.equal(local.brokenImages, 0, `${slug}@${width}: broken image`);
        assert.equal(local.fonts, 0);
        assert.equal(local.storage, 0);
        assert.equal(local.webdriver, true);
        assert.equal(local.userAgent, userAgent);
        assert.deepEqual(local.duplicateIds, []);
        for (const picture of await page.locator('.replica-card-picture').filter({ visible: true }).all()) {
          const image = picture.locator('img');
          const selected = await image.evaluate((img) => {
            const source = img.parentElement.querySelector('source');
            const expected = matchMedia(source.media).matches ? source.srcset : img.getAttribute('src');
            return { actual: img.currentSrc, expected: new URL(expected, location.href).href,
              naturalWidth: img.naturalWidth, width: img.getBoundingClientRect().width,
              pictureWidth: img.parentElement.getBoundingClientRect().width };
          });
          assert.equal(selected.actual, selected.expected, `${slug}@${width}: responsive card source`);
          assert.equal(selected.width, selected.pictureWidth, 'Card image must fill its picture');
          if (width < 768) assert.ok(selected.naturalWidth <= 750, 'Mobile card rendition must not exceed 750px');
        }
        for (const banner of await page.locator('.replica-photo-banner').filter({ visible: true }).all()) {
          const image = banner.locator('.replica-photo-banner-image');
          assert.ok(!(await banner.innerText()).includes(await image.getAttribute('alt')), `${slug}: image alternative must not become visible copy`);
          const frame = await banner.boundingBox();
          assert.equal(frame.x, 0);
          assert.equal(frame.width, width, `${slug}: photo banner must be full bleed`);
        }
        if (slug === 'weight') {
          const comparison = page.getByRole('heading', { name: /Discover how Zepbound/ });
          assert.equal(await comparison.evaluate((heading) => getComputedStyle(heading).color), 'rgb(255, 255, 255)', `comparison heading foreground at ${width}px`);
          assert.equal(await comparison.locator('strong').evaluate((text) => getComputedStyle(text).color), 'rgb(255, 255, 255)', `comparison emphasis foreground at ${width}px`);
          const highlight = comparison.locator('.replica-highlight-primary');
          assert.equal(await highlight.textContent(), 'Zepbound®');
          assert.equal(await highlight.evaluate((text) => getComputedStyle(text).color), 'rgb(121, 222, 0)', `comparison brand highlight at ${width}px`);
          const banner = page.locator('.replica-photo-banner').filter({ visible: true });
          const photo = banner.getByRole('img', { name: 'woman putting on a helmet sitting on a motorbike', exact: true });
          assert.equal(await photo.count(), 1);
          assert.ok(!(await banner.innerText()).includes(await photo.getAttribute('alt')), 'Image alternative must not become visible copy');
          const frame = await banner.boundingBox();
          assert.equal(frame.x, 0);
          assert.equal(frame.width, width, 'Photo banner must span the viewport');
          assert.equal(await banner.getByRole('heading').evaluate((heading) => getComputedStyle(heading).fontSize), width < 768 ? '36px' : '60px');
          assert.equal(await banner.locator('.replica-banner-description p').evaluate((description) => getComputedStyle(description).fontSize), width < 768 ? '18px' : '20px');
        }
        await page.locator('.replica-menu-toggle').click();
        assert.equal(await page.locator('.replica-menu').isVisible(), true);
        await page.locator('.replica-menu-toggle').click();
        await page.locator('.replica-safety > summary').click();
        assert.equal(await page.locator('.replica-safety').getAttribute('open'), '');
        await page.locator('.replica-safety > summary').click();
        const accordion = page.locator('.replica-accordion details').first();
        if (await accordion.count()) {
          const wasOpen = await accordion.getAttribute('open');
          await accordion.locator('summary').click();
          assert.notEqual(await accordion.getAttribute('open'), wasOpen);
        }
        const signup = page.locator('[data-open-modal="signup"]').filter({ visible: true }).first();
        if (await signup.count()) {
          await signup.click();
          assert.equal(await page.locator('dialog[open]').isVisible(), true);
          assert.ok(await page.locator('dialog[open] [data-demo-form] button').count());
          assert.equal(await page.locator('dialog[open] [data-demo-form] button:not(:disabled)').count(), 0);
          assert.equal(await page.locator('dialog[open] form').evaluate((form) => form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))), false);
          await page.locator('dialog[open] [data-close-dialog]').click();
        }
        const quiz = page.locator('[data-open-modal="quiz"]').filter({ visible: true }).first();
        if (await quiz.count()) {
          await quiz.click();
          assert.equal(await page.locator('dialog[open] [data-quiz-status]').isVisible(), true);
          assert.equal(await page.locator('dialog[open] [data-demo-control]:not(:disabled)').count(), 0);
          await page.locator('dialog[open] [data-close-dialog]').click();
        }
        if (slug === 'support-resources') {
          const tabs = page.locator('.replica-tabs').first();
          await tabs.locator('[role="tab"]').nth(1).click();
          assert.equal(await tabs.locator('[role="tab"]').nth(1).getAttribute('aria-selected'), 'true');
          await tabs.locator('[role="tab"]').first().click();
        }
        await page.screenshot({ path: `stardust/validation/offline/${slug}-${width}.png`, fullPage: true });
        assert.deepEqual(errors, [], `${slug}@${width}: browser exceptions`);
        results.push({ slug, width, ...local, localChecks: 'passed', sourceFidelity: 'ungated', sourceInteractionParity: 'not-observed' });
        await page.close();
      }
      assert.deepEqual(outbound, [], 'No external source requests may be attempted');
      await context.close();
    }
    assert.equal((await fetch(`${base}/assets/fonts/source.woff2`)).status, 403);
    assert.equal((await fetch(`${base}/../current/brand-review.html`)).status, 404);
    assert.equal((await fetch(`${base}/index-proposed.html`, { method: 'POST' })).status, 405);
  } finally {
    await browser.close();
    await writeFile('stardust/validation/offline/checks.json', `${JSON.stringify({
      _provenance: { writtenBy: 'stardust:replica', writtenAt: new Date().toISOString(), mode: 'local-only-no-source-requests' },
      content: checks, checks: results, sourceFidelity: 'ungated',
    }, null, 2)}\n`);
  }
});

await mkdir('stardust/validation/offline', { recursive: true });
