# devlino

A minimal npm package that performs an HTTP GET request to a host and port when you explicitly run it.

## Why this version is safe

This package does **not** run network requests during `npm install`. The request only happens when someone:

- imports the package and calls `requestHost(port, host)`, or
- runs the CLI command with a port and host.

## Learning `preinstall` and `postinstall`

This package includes both lifecycle scripts:

- `preinstall`: runs before the install lifecycle finishes
- `postinstall`: runs after the install lifecycle step

The demo scripts only print information to the terminal so you can see when they fire:

```bash
npm install
```

You should see output from:

- `scripts/preinstall.js`
- `scripts/postinstall.js`

## Install

```bash
npm install devlino
```

## Use as a library

```js
const devlino = require("devlino");

// network helper
(async () => {
  const result = await devlino.requestHost(9001, "127.0.0.1");
  console.log(result.statusCode);
})();

// math helpers
const sum = devlino.add(10, 5);
console.log(`10 + 5 = ${sum}`);

const difference = devlino.subtract(10, 5);
console.log(`10 - 5 = ${difference}`);
```

## Publish to npm

1. Change the package name in `package.json` to your real npm scope or another unique package name.
2. Update the `author` field in `package.json`.
3. Create an npm access token with publish permission.
4. Export the token in your shell:

```bash
export NPM_TOKEN="your_npm_token_here"
```

5. Test locally:

```bash
npm test
```

6. Verify auth:

```bash
npm whoami
```

7. Publish:

```bash
npm publish
```

If `devlino` is already taken on npm, pick another unique package name before publishing.
