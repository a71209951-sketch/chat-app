import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // GitHub Pages(https://a71209951-sketch.github.io/chat-app/)는 /chat-app/ 하위에서 서비스되므로 빌드 시 base 지정
  base: command === 'build' ? '/chat-app/' : '/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          recharts: ['recharts'],
        },
      },
    },
  },
}));
