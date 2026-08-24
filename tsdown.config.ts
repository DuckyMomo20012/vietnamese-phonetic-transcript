import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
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
