import { defineConfig } from 'tsup';

export default defineConfig([
  // Main entry point
  {
    entry: ['src/index.ts'],
    format: ['cjs', 'esm'],
    dts: true,
    splitting: false,
    sourcemap: true,
    clean: true,
    treeshake: true,
    minify: false,
    outDir: 'dist',
    tsconfig: 'tsconfig.build.json',
    outExtension({ format }) {
      return {
        js: format === 'cjs' ? '.cjs' : '.mjs',
      };
    },
  },
  // Submodules
  {
    entry: {
      'string/index': 'src/string/index.ts',
      'array/index': 'src/array/index.ts',
      'object/index': 'src/object/index.ts',
      'function/index': 'src/function/index.ts',
      'promise/index': 'src/promise/index.ts',
      'number/index': 'src/number/index.ts',
      'date/index': 'src/date/index.ts',
      'validation/index': 'src/validation/index.ts',
      'browser/index': 'src/browser/index.ts',
      'node/index': 'src/node/index.ts',
      'uuid/index': 'src/uuid/index.ts',
    },
    format: ['cjs', 'esm'],
    dts: true,
    splitting: false,
    sourcemap: true,
    treeshake: true,
    minify: false,
    outDir: 'dist',
    tsconfig: 'tsconfig.build.json',
    outExtension({ format }) {
      return {
        js: format === 'cjs' ? '.cjs' : '.mjs',
      };
    },
  },
]);
