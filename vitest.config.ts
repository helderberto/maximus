import { fileURLToPath } from 'node:url';
import { tsLibrary } from '@helderberto/vitest-config/ts-library';
import { defineConfig, mergeConfig } from 'vitest/config';

export default mergeConfig(
  tsLibrary,
  defineConfig({
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    test: {
      // Node's own localStorage global would shadow the happy-dom one.
      execArgv: ['--no-experimental-webstorage'],
    },
  }),
);
