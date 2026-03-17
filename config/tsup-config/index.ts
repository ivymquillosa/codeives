import { defineConfig, type Options } from 'tsup'

export default function baseConfig(overrides: Options = {}) {
  return defineConfig({
    entry: ['src/index.ts'],
    format: 'esm',
    dts: true,
    treeshake: true,
    splitting: true,
    sourcemap: true,
    clean: true,
    external: ['react'],
    outExtension: () => ({ js: '.js' }),
    ...overrides
  })
}
