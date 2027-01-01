# Security

## Device links are credentials

Use only a link you generated for yourself on a trusted Pi Roam site. The plugin checks the exact origin, `/_pi-roam/sign-in/link/#` prefix and token format. It cannot tell who created a link or whether it still works.

The field is masked. The plugin does not read the clipboard, log the link or save it in browser storage. It clears the field on submit and `pagehide`. It does not clear your clipboard or control password managers.

The browser excludes the fragment from the navigation request. Scripts on the destination page can read it. Pi Roam’s built-in sign-in page handles redemption and session storage. Trust only plugins and scripts you have reviewed. If a link leaks, review connected devices in Pi Roam and revoke unexpected access.

## Reporting

GitHub private vulnerability reporting is not enabled. Do not post sensitive details, reproduction steps for a vulnerability, tokens, logs or screenshots publicly. If no private contact is available, request a private reporting channel in a public issue without describing the vulnerability. Use synthetic data only, even in private reports.
