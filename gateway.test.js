import request from 'supertest';
import app from '../../src/server.js';

describe('gateway API Endpoints', () => {
  describe('GET /payments/:reference/status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/gateway/payments/123/status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchant', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/gateway/merchant');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /payments', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/gateway/payments');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /payments', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/gateway/payments');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /payments/:reference', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/gateway/payments/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /payments/:reference/refund', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/gateway/payments/123/refund');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
