# @fagao-ai/opendal-s3

S3-only Node.js binding for [Apache OpenDAL](https://opendal.apache.org/).

This package keeps the `Operator` API used by the official `opendal` Node binding, but compiles only the `services-s3` feature instead of shipping every backend.

The current prebuilt binaries are around 3-5 MB each, versus roughly 67 MB for the all-services macOS package.

## Platforms

- macOS Apple Silicon (`darwin-arm64`)
- macOS Intel (`darwin-x64`)
- Windows x64 (`win32-x64-msvc`)
- Linux x64 (`linux-x64-gnu`)

## Install

Until the package is published to npm, install the multi-platform tarball from the matching GitHub Release:

```bash
npm install "https://github.com/fagao-ai/opendal-s3/releases/download/v0.1.0/fagao-ai-opendal-s3-0.1.0.tgz"
```

## Usage

```js
const { Operator } = require('@fagao-ai/opendal-s3')

const op = new Operator('s3', {
  bucket: 'my-bucket',
  region: 'us-east-1',
  endpoint: 'https://s3.us-east-1.amazonaws.com',
  access_key_id: '...',
  secret_access_key: '...',
  disable_config_load: 'true'
})

const meta = await op.stat('path/to/file.zip')
const reader = await op.reader('path/to/file.zip')
reader.createReadStream().pipe(process.stdout)
```

## Build

Requires Rust and Node.js 22.

```bash
npm ci
npm run build
```

The GitHub Actions workflow builds all supported platforms and publishes the assembled tarball to a GitHub Release. If an `NPM_TOKEN` secret is configured, it also publishes to npm.

## Provenance

The Rust binding source is derived from Apache OpenDAL's Node.js binding at commit `689d6617587e27c608ea9089e90170fbf25fb6e2` (the `0.49.13` binding / `0.59.5` core release era), with these changes:

- default features reduced to `services-s3`
- crates.io `opendal` dependency instead of the monorepo path
- release profile optimized for size and stripped
- multi-platform release packaging

Original project: https://github.com/apache/opendal

Licensed under Apache-2.0. See `LICENSE`, `NOTICE`, and `LICENSE-MPL-2.0.txt`.
