import { defineConfig } from 'tsup';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  external: ['react', 'react-native', 'react-redux', '@reduxjs/toolkit'],
  esbuildOptions(options) {
    options.alias = {
      ...(options.alias ?? {}),
      '@form-core': path.resolve(__dirname, '../core/src'),
    };
  },
});
