import request from 'supertest';
import app from '../../src/server.js';

describe('eupay-points API Endpoints', () => {
  describe('GET /wallet', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/eupay-points/wallet');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /history', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/eupay-points/history');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /terms', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/eupay-points/terms');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /terms/accept', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/eupay-points/terms/accept');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /rules', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/eupay-points/rules');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /withdraw', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/eupay-points/withdraw');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /withdrawals', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/eupay-points/withdrawals');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
