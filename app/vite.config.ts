import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const isDemoMode = process.env.VITE_ENV === 'demo';

// HEAD commit of the repository at build time. Falls back to 'unknown' when git is unavailable
// (for example, when building from a source tarball).
const readGitCommit = (): { hash: string; date: string } => {
  try {
    const repoRoot = fileURLToPath(new URL('..', import.meta.url));
    const [hash, date] = execFileSync('git', ['log', '-1', '--format=%H%n%cI'], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim().split('\n');
    return { hash, date };
  } catch {
    return { hash: 'unknown', date: 'unknown' };
  }
};

const gitCommit = readGitCommit();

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
  define: {
    __APP_COMMIT_HASH__: JSON.stringify(gitCommit.hash),
    __APP_COMMIT_DATE__: JSON.stringify(gitCommit.date),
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
