import {defineConfig} from 'vitest/config';
export default defineConfig({define: {__HAS_PROTOTYPE__: 'false'}, test: {include: ['src/**/*.test.ts'], environment: 'node'}});
