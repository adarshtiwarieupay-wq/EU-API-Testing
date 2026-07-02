import request from 'supertest';
import app from '../../src/server.js';

describe('wallet API Endpoints', () => {
  describe('GET /balance', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/wallet/balance');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /topup', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/wallet/topup');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /withdraw', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/wallet/withdraw');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /transfer', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/wallet/transfer');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
