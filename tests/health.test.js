const request = require('supertest');

// Import app (server.js exports the Express app)
const app = require('../server');

describe('Health endpoint', () => {
  it('GET /health should return ok true', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });
});
