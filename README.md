# PWA sign-in for Pi Roam

Paste your own one-time device link into the signed-out Home Screen app without opening it in Safari.

## Install

Keep Pi Roam’s built-in `pi.sign-in` plugin enabled. Install only one copy of `matthewryanscott.pwa-sign-in`.
From this checkout, run `npm ci`, then `pi-roam plugin install "$PWD"`. Follow the prompts in Plugins to apply the change.
The repository root is the plugin folder. The npm package is private.

If you used the previous plugin ID, replace that installation rather than running both.
Pi Roam treats the new ID as a separate plugin. This plugin stores no session data to migrate.

## Sign in

1. In Safari, open the same Pi Roam site over HTTPS. Choose **Sign in another device**.
2. Copy your own link. Treat it like a password. Never share it or use a link from someone else.
3. Open the signed-out Home Screen app. Paste the link and tap **Sign in**.

The field appears only in a secure, top-level page. The plugin checks the exact origin, device-link path and token format.
It clears the field on submission or page hide. It passes the token in the URL fragment to Pi Roam’s built-in sign-in page.
Only Pi Roam can check whether the link is valid and unused.

## Test

Use Node.js 24 or later. Run `npm ci`, `npx playwright-core install webkit`, then `npm test`.
The test runs the head script against a simulated signed-out page in mobile WebKit.
It intercepts browser requests and uses a fake token. It does not test a live Pi Roam installation or create a session.

The plugin depends on the signed-out heading (`.pi-roam-signed-out h1`) and Pi Roam’s device-link format.
Check both if a Pi Roam update changes the sign-in page.
