const path = require('path');
const express = require('express');

function createApp(apiUrl) {
  const app = express();

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  // Entrega al navegador la URL de la API (se define al desplegar)
  app.get('/config.js', (req, res) => {
    res.type('application/javascript');
    res.send(`window.API_URL = ${JSON.stringify(apiUrl)};`);
  });

  app.use(express.static(path.join(__dirname, '..', 'public')));
  return app;
}

module.exports = createApp;
