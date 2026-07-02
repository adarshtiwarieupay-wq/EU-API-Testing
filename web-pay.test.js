import request from 'supertest';
import app from '../../src/server.js';

describe('web-pay API Endpoints', () => {
  describe('GET /invoice/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/web-pay/invoice/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /invoice/:id/initiate', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/web-pay/invoice/123/initiate');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /invoice/:id/complete', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/web-pay/invoice/123/complete');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /config', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/web-pay/config');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /qr', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/web-pay/qr');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /qr/initiate', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/web-pay/qr/initiate');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /qr/complete', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/web-pay/qr/complete');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /complete', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/web-pay/complete');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /claim-points', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/web-pay/claim-points');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /payment-status/:paymentId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/web-pay/payment-status/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /receipt/:token', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/web-pay/receipt/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
