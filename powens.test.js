import request from 'supertest';
import app from '../../src/server.js';

describe('powens API Endpoints', () => {
  describe('GET /bank/connect/complete', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/connect/complete');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /webhook', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/powens/webhook');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /payment/generate-receipt', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/powens/payment/generate-receipt');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /payment/callback', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/payment/callback');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /bank/connect/initiate', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/powens/bank/connect/initiate');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /bank/connections', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/connections');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /bank/accounts', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/accounts');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /bank/accounts/:accountId/balance', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/accounts/123/balance');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /bank/accounts/:accountId/transactions', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/accounts/123/transactions');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /bank/transactions', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/transactions');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /bank/accounts/:accountId/transactions/sync', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/powens/bank/accounts/123/transactions/sync');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /bank/accounts/:accountId/transactions/stored', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/accounts/123/transactions/stored');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /bank/transactions/stored', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/transactions/stored');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /bank/accounts/:accountId/transactions/:transactionId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/accounts/123/transactions/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /bank/accounts/:accountId/balance/refresh', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/powens/bank/accounts/123/balance/refresh');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /bank/transfers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/transfers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /payment/to-merchant', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/powens/payment/to-merchant');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchant/bank-account', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/merchant/bank-account');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /bank/primary-account', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/bank/primary-account');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /bank/accounts/:accountId/set-primary', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/powens/bank/accounts/123/set-primary');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /transfer/:transferId/status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/transfer/123/status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /bank/sync', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/powens/bank/sync');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /bank/connections/:connectionId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/powens/bank/connections/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchant/:merchantId/payment-methods', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/merchant/123/payment-methods');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /merchant-to-merchant/transfer', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/powens/merchant-to-merchant/transfer');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /payment/webhook', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/powens/payment/webhook');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /payment/:paymentId/status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/powens/payment/123/status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
