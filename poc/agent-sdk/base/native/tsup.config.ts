import { defineConfig } from 'tsup';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  external: ['react', 'react-native'],
  esbuildOptions(options) {
    options.alias = {
      ...(options.alias ?? {}),
      '@base-core': path.resolve(__dirname, '../core/src'),
    };
  },
});
