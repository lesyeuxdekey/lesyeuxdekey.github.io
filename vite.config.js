import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// This is a GitHub Pages user site (lesyeuxdekey.github.io), so assets live at '/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
});
