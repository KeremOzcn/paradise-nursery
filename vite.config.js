// Adapted from the IBM Developer Skills Network e-plantShopping starter.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
});
