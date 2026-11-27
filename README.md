# Stronghold Tracker

Independent English dashboard for Arknights Stronghold Protocol. Uses authorized Skland requests directly from the browser; QR authorization is exchanged temporarily on the Node server. Credentials and accumulated statistics are stored in the user's browser, not in a server database.

## Run locally

Node.js 22 or newer: `npm ci` then `npm start`. Open http://localhost:3000. Use HTTPS for remote deployments.

## Attribution

Skland API client, QR authorization, game record normalization and statistics utilities adapted from [gxy12345/arknights-stronghold-protocol](https://github.com/gxy12345/arknights-stronghold-protocol) (Apache License 2.0), which credits arknights-plugin. Original license retained. The tracker frontend is newly written. Game assets belong to their respective owners. This is an unofficial project. Upstream APIs may change or restrict access.

The first version is a prototype; authenticated integration and browser acceptance testing remain necessary.
