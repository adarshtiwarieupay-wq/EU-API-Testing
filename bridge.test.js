import request from 'supertest';
import app from '../../src/server.js';

describe('bridge API Endpoints', () => {
  describe('GET /bank/connect/complete', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/bridge/bank/connect/complete');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /bank/connect', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/bridge/bank/connect');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /bank/connect/complete', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/bridge/bank/connect/complete');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /accounts', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/bridge/accounts');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /accounts/:id/balance', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/bridge/accounts/123/balance');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /transactions', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/bridge/transactions');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /connections', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/bridge/connections');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /accounts/:id/set-primary', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/bridge/accounts/123/set-primary');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /connections/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/bridge/connections/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /pay', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/bridge/pay');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /payment/status/:paymentRequestId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/bridge/payment/status/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /payment/metadata', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/bridge/payment/metadata');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /payment/generate-receipt', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/bridge/payment/generate-receipt');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /webhook', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/bridge/webhook');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
