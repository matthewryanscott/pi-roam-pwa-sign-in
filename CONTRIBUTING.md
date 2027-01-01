# Contributing

Work in a separate checkout, not the folder loaded by Pi Roam. Use Node 26.15.1 and npm:

```sh
npm ci --ignore-scripts --no-audit
./node_modules/.bin/playwright-core install webkit
npm test
```

The smoke test intercepts requests in a fresh mobile WebKit context. It uses reserved `.invalid` hosts and a synthetic token. It never needs a Pi server, account or device. CI runs the same tests on Ubuntu with WebKit’s system dependencies.

Keep the plugin ID stable. Add a regression check for changes to link handling. Include test results and update the changelog in your pull request. Never include real links, tokens, account information or live screenshots. See [security reporting](SECURITY.md).

## Refresh the screenshot

After setup, run `npm test -- --screenshot` from the repository root. This separate mode renders the production head script in the signed-out fixture at 375 px. It captures only the plugin panel and exits before entering any data. Check `docs/paste-link.png` for an empty field, readable text and unclipped controls. Run `npm test` separately.

## Optional iPhone check without signing in

Use only an existing, signed-out Home Screen app on a dedicated test iPhone and test site. Otherwise skip this check. Do not install anything, sign out, generate links or change device settings.

1. Open the test app. Confirm there is one **Paste sign-in link** field.
2. Type `not-a-link` and tap **Sign in**.
3. Confirm the field clears, the page asks for a fresh link and the app stays signed out on the same page.

Stop if the app navigates. Report only the observed behavior and software versions.
