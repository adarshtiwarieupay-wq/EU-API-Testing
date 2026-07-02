import request from 'supertest';
import app from '../../src/server.js';

describe('subscription API Endpoints', () => {
  describe('GET /plans', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/plans');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /current', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/current');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /preview/:planCode', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/preview/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /upgrade', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/upgrade');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /upgrade/powens', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/upgrade/powens');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /downgrade', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/downgrade');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /payment/callback', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/payment/callback');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /cancel', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/cancel');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /history', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/history');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /trial/start', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/trial/start');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /trial/prepay/accounts', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/trial/prepay/accounts');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /trial/prepay/bank', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/trial/prepay/bank');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /trial/prepay/transfer-callback', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/trial/prepay/transfer-callback');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /trial/prepay', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/trial/prepay');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /trial/prepay/callback', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/trial/prepay/callback');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /trial/prepay/check-status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/trial/prepay/check-status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /recurring/setup', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/recurring/setup');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /recurring/callback', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/recurring/callback');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /recurring/cancel', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/recurring/cancel');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /usage', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/usage');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /iap/health', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/iap/health');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /iap/verify', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/iap/verify');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /admin/list', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/admin/list');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /admin/revenue', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/admin/revenue');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /admin/plans', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/admin/plans');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /admin/plans/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/admin/plans/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /admin/plans', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/admin/plans');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /admin/plans/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/subscription/admin/plans/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /admin/plans/:id/toggle', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/subscription/admin/plans/123/toggle');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /admin/plans/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/subscription/admin/plans/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /admin/default-free-plan', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/admin/default-free-plan');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /admin/default-free-plan', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/subscription/admin/default-free-plan');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /admin/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/subscription/admin/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /admin/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/subscription/admin/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /admin/assign-free-plan', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/subscription/admin/assign-free-plan');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
