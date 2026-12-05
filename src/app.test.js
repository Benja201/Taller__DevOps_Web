const request = require('supertest');
const createApp = require('./app');

describe('Servidor web', () => {
  const app = createApp('http://localhost:3001');

  test('GET /health responde ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('GET /config.js expone la URL de la API', async () => {
    const res = await request(app).get('/config.js');
    expect(res.type).toBe('application/javascript');
    expect(res.text).toBe('window.API_URL = "http://localhost:3001";');
  });

  test('GET / sirve la página principal', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Mis tareas');
  });
});
