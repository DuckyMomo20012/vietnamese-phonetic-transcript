import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    index: 'lib/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: {
    build: true,
  },
  outDir: 'dist',
  sourcemap: true,
  clean: true,
  shims: true,
  target: false,
})
