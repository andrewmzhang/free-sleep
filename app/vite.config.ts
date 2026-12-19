import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const isDemoMode = process.env.VITE_ENV === 'demo';

// Generated output must use spaces only. Third-party code is emitted with tab indentation,
// so convert tabs in the emitted chunks. The build check in CI fails if any tab survives.
const spacesOnlyOutput = {
  name: 'spaces-only-output',
  generateBundle(_options: unknown, bundle: Record<string, { type: string; code?: string }>) {
    for (const file of Object.values(bundle)) {
      if (file.type === 'chunk' && file.code !== undefined) {
        file.code = file.code.replace(/\t/g, '    ');
      }
    }
  },
};

export default defineConfig({
  plugins: [react(), spacesOnlyOutput],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    host: '0.0.0.0', // This makes the server accessible to other devices on the network
    port: 5173, // Optional: specify a port if you want something other than the default
  },
  build: {
    sourcemap: false,
    minify: false,
    outDir: isDemoMode ? './dist/' : '../server/public/',
    rolldownOptions: {
      output: {
        entryFileNames: 'index.js', // Set the name for the JS entry file
        chunkFileNames: '[name]-[hash].js', // Names for dynamic imports
        assetFileNames: ({ names }) => {
          if (names.some(name => name.endsWith('.css'))) {
            return 'index.css';
          }
          return '[name]-[hash].[ext]';
        },
      },
    },
  },
});
