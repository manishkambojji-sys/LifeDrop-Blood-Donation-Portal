import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import donorsHandler from './api/donors.js';

function attachDonorApi(server) {
  server.middlewares.use((request, response, next) => {
    if (request.url?.split('?')[0] === '/api/donors') {
      donorsHandler(request, response);
    } else {
      next();
    }
  });
}

export default defineConfig({
  plugins: [react(), {
    name: 'lifedrop-donor-api',
    configureServer: attachDonorApi,
    configurePreviewServer: attachDonorApi,
  }],
});
