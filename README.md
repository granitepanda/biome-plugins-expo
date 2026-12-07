# biome-plugins-expo

[Biome](https://biomejs.dev) GritQL plugins that cover the rules of
`eslint-plugin-expo`, plus an asset-only `require()` check for React Native.
With them, an Expo app can lint with Biome alone and drop ESLint.

> **Made by an AI.** An AI agent (Claude) wrote these plugins, the fixtures and
> this README, and a human approved publishing them. They are tested
> against the fixtures in this repo and against one real Expo app, nothing more.
> This is not a Biome or Expo project.

## Plugins

| Plugin | Replaces | Flags |
|---|---|---|
| `no-dynamic-env-var.grit` | `expo/no-dynamic-env-var` | `process.env[x]` and `process.env["X"]`. Expo only inlines `process.env.EXPO_PUBLIC_X`. |
| `no-env-var-destructuring.grit` | `expo/no-env-var-destructuring` | `const { X } = process.env` |
| `use-dom-named.grit` | `expo/use-dom-exports` (part 1) | any non-type export besides the default in a `"use dom"` file |
| `use-dom-async.grit` | `expo/use-dom-exports` (part 2) | an `async` default export in a `"use dom"` file |
| `no-require-non-asset.grit` | `@typescript-eslint/no-require-imports` with an asset allow-list | `require()` of anything that isn't a static asset (`.png`, `.ttf`, `.mp3`, …) |

Differences from the ESLint rules:

- `no-dynamic-env-var` also flags dynamic access inside function bodies
  (`function f(n) { return process.env[n] }`). `eslint-plugin-expo` lets that
  through, but Expo can't inline it either, so it's stricter on purpose.
- Biome plugins can't be configured, so the asset extension list is fixed in
  the `.grit` file. Copy and edit it if you need others.
- Suppress one plugin with `// biome-ignore lint/plugin/<file-name>: <reason>`
  (e.g. `lint/plugin/no-dynamic-env-var`), or all of them with
  `// biome-ignore lint/plugin: <reason>`.

## Use

Not on npm. Either copy the `.grit` files you want from `plugins/` into your
repo, or install from GitHub. npm 12 refuses git dependencies unless you
allow them:

```sh
npm i -D --allow-git=all @biomejs/biome github:granitepanda/biome-plugins-expo#v0.1.0
```

If you copy the files, point the paths below at your copies.

```json
{
  "plugins": [
    "./node_modules/biome-plugins-expo/plugins/no-dynamic-env-var.grit",
    "./node_modules/biome-plugins-expo/plugins/no-env-var-destructuring.grit",
    "./node_modules/biome-plugins-expo/plugins/use-dom-named.grit",
    "./node_modules/biome-plugins-expo/plugins/use-dom-async.grit",
    "./node_modules/biome-plugins-expo/plugins/no-require-non-asset.grit"
  ]
}
```

Tested with Biome 2.6.10. GritQL plugins are still evolving in Biome, so pin
Biome exactly and re-run `npm test` here before you upgrade.

## Test

```sh
npm install && npm test
```

Each fixture line that should be flagged ends in `// expect: <rule>`. The test
fails on a missing diagnostic, an extra one, or any non-plugin diagnostic.

## License

MIT
