const assert = require('node:assert/strict');
const { webkit } = require('playwright-core');

const manifest = require('./plugin.json');
const entry = require('node:fs').readFileSync(`${__dirname}/plugin.ts`, 'utf8');
assert.equal(manifest.name, 'matthewryanscott.pwa-sign-in');
assert.equal(entry.match(/plugin\(["']([^"']+)["']\)/)?.[1], manifest.name);
assert.deepEqual(manifest.requires, ['pi.sign-in']);

(async () => {
	const { source } = await import('./signed-out.ts');
	const origin = 'https://roam.invalid';
	const path = '/_pi-roam/sign-in/link/';
	const dummy = '00000000-0000-0000-0000-000000000000.' + 'A'.repeat(22);
	const link = origin + path + '#' + dummy;
	const browser = await webkit.launch();
	try {
		const page = await browser.newPage({
			isMobile: true,
			hasTouch: true,
			viewport: { width: 375, height: 700 },
			serviceWorkers: 'block',
		});
		page.setDefaultTimeout(5000);
		const requests = [];
		await page.context().route('**/*', route => {
			const request = route.request();
			const url = request.url();
			requests.push([request.method(), url]);
			if (request.method() !== 'GET') return route.abort();
			if (url === origin + '/') return route.fulfill({
				contentType: 'text/html',
				body: `<!doctype html><head><meta name="viewport" content="width=device-width, initial-scale=1"><script>${source}</script></head>
					<body><main class="pi-roam-signed-out"><h1>Signed out</h1></main></body>`,
			});
			if (url === origin + path) return route.fulfill({
				contentType: 'text/html', body: '<p>Simulated handoff</p>',
			});
			return route.abort();
		});
		await page.goto(origin);
		const input = page.getByPlaceholder('Paste sign-in link');
		const button = page.getByRole('button', { name: 'Sign in', exact: true });
		await input.waitFor();
		assert.equal(await input.getAttribute('type'), 'password');
		await input.fill(link);
		await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
		assert.equal(await input.inputValue(), '');
		for (const bad of [
			link.replace(origin, 'https://other.invalid'),
			link.replace('/link/', '/owner/'),
			link + '?',
			'javascript:void(0)',
			origin + path,
		]) {
			await input.fill(bad);
			await button.tap();
			assert.equal(page.url(), origin + '/');
			assert.equal(await input.inputValue(), '');
			assert.equal(await page.getByRole('alert').textContent(), 'Use a fresh device link for roam.invalid.');
		}
		await input.fill(link);
		await input.press('Enter');
		await page.waitForURL(link);
		assert.deepEqual(requests, [['GET', origin + '/'], ['GET', origin + path]]);
		console.log('WebKit: field cleared, invalid links rejected, dummy link handed off.');
	} finally {
		await browser.close();
	}
})();
