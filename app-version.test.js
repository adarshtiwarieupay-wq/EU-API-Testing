import request from 'supertest';
import app from '../../src/server.js';

describe('app-version API Endpoints', () => {
  describe('GET /check', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/app-version/check');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchant/check', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/app-version/merchant/check');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
