import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import https from 'https';

const GAS_URL = 'https://script.google.com/macros/s/AKfycbwyHmnI4nmmYxWvy4yjniQz7mKw2fwMppCOyZUTM7e30oZjXybkqDEKR_tEDQQ16Pl9dA/exec';

// Plugin personalizado para proxy a Google Apps Script
function gasProxyPlugin(): Plugin {
  return {
    name: 'gas-proxy',
    configureServer(server) {
      server.middlewares.use('/api', (req, res) => {
        const url = new URL(GAS_URL);

        // Agregar query params de la request original
        const originalUrl = new URL(req.url || '', 'http://localhost');
        originalUrl.searchParams.forEach((value, key) => {
          url.searchParams.append(key, value);
        });

        // Configurar headers CORS inmediatamente
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        // Manejar preflight OPTIONS
        if (req.method === 'OPTIONS') {
          res.statusCode = 200;
          res.end();
          return;
        }

        let headersSent = false;

        // Función para seguir redirecciones
        const fetchWithRedirect = (targetUrl: string) => {
          https.get(targetUrl, (response) => {
            // Si es una redirección, seguirla
            if (response.statusCode === 302 || response.statusCode === 301) {
              const redirectUrl = response.headers.location;
              if (redirectUrl) {
                fetchWithRedirect(redirectUrl);
                return;
              }
            }

            // Configurar Content-Type solo una vez
            if (!headersSent) {
              res.setHeader('Content-Type', 'application/json');
              headersSent = true;
            }

            let data = '';
            response.on('data', (chunk) => {
              data += chunk;
            });
            response.on('end', () => {
              if (!res.writableEnded) {
                res.end(data);
              }
            });
          }).on('error', (err) => {
            console.error('Proxy error:', err);
            if (!res.writableEnded) {
              res.statusCode = 500;
              res.end(JSON.stringify({ success: false, error: err.message }));
            }
          });
        };

        fetchWithRedirect(url.toString());
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), gasProxyPlugin()],
  base: '/aula-sinapsis/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
