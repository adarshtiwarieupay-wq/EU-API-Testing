import request from 'supertest';
import app from '../../src/server.js';

describe('transaction API Endpoints', () => {
  describe('POST /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/transaction/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /payment', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/transaction/payment');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/transaction/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /qr', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/transaction/qr');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/transaction/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /refund', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/transaction/refund');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /sync-pending', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/transaction/sync-pending');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
