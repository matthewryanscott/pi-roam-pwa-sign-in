# PWA sign-in for Pi Roam

[![WebKit CI](https://github.com/matthewryanscott/pi-roam-pwa-sign-in/actions/workflows/ci.yml/badge.svg)](https://github.com/matthewryanscott/pi-roam-pwa-sign-in/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Paste a one-time device link into the signed-out Home Screen app instead of opening it in Safari.

![Instructions to copy your own device link, an empty Paste sign-in link field and the Sign in button](docs/paste-link.png)

*Plugin panel in a 375 px WebKit test fixture, without Pi Roam’s surrounding page or theme.*

## Install

Install as the owner of a running Pi Roam server. Keep Pi Roam’s built-in `pi.sign-in` enabled. From a trusted checkout in a permanent folder, run:

```sh
npm ci --ignore-scripts --no-audit
pi-roam plugin install "$PWD"
```

Follow the prompts in **Plugins**. Keep only one copy of `matthewryanscott.pwa-sign-in`, including any earlier installation under another ID. The plugin stores no session data to migrate.

**Compatibility:** The local folder plugin loaded on Pi Roam 1.12.0. Dependency installation and simulated mobile WebKit tests passed on Node 26.15.1. These checks do not verify a physical iPhone or a live sign-in. The npm package is private.

## Use

1. In Safari, open your signed-in Pi Roam site over HTTPS. Choose **Your settings → Sign-ins and security → Sign in another device**.
2. Copy your own link. Treat it like a password. Never use someone else’s link.
3. Open the signed-out Home Screen app for the same site. Paste the link and tap **Sign in**.

![The plugin checks the site and link format. Only if both match does Pi Roam check validity and prior use.](docs/flow.svg)

The plugin clears the field on submission or page hide. It passes the token in the URL fragment to Pi Roam. See [security limits](SECURITY.md).

**Example without credentials:** Enter `not-a-link`. The field clears and asks for a fresh device link without navigating. See the [safe iPhone check](CONTRIBUTING.md).

## Troubleshooting and removal

- **No field:** Check that both plugins are loaded. Open the signed-out page directly over HTTPS, outside an iframe. The plugin needs `.pi-roam-signed-out h1`.
- **Link rejected:** Check the scheme, host and port. Use the complete device link from the same origin. A change to Pi Roam’s link format can break this check.
- **Uninstall:** In **Plugins**, remove this checkout’s source and follow the prompts. Leave `pi.sign-in` enabled. Removal does not revoke sessions.

[Tests and contributions](CONTRIBUTING.md) · [Changes](CHANGELOG.md) · [MIT license](LICENSE)
