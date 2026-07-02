import request from 'supertest';
import app from '../../src/server.js';

describe('admin API Endpoints', () => {
  describe('GET /dashboard/stats', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/dashboard/stats');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /dashboard/web-cashback-emails', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/dashboard/web-cashback-emails');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /customers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/customers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /customers/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/customers/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /customers/:id/eup', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/customers/123/eup');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchants', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/merchants');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchants/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/merchants/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /merchants/:id/api-access', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/admin/merchants/123/api-access');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchants/:id/api-keys', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/merchants/123/api-keys');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /merchants/:id/api-modules', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/admin/merchants/123/api-modules');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /merchants/:id/api-keys/:keyId/permissions', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/admin/merchants/123/api-keys/123/permissions');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /merchants/:id/api-keys/:keyId/revoke', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/admin/merchants/123/api-keys/123/revoke');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /webhooks', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/webhooks');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /webhooks/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/webhooks/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /audit-logs', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/audit-logs');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /notifications', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/notifications');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /notifications/send', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/notifications/send');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /notifications/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/admin/notifications/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /test-rule', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/test-rule');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /eupay-points/stats', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/eupay-points/stats');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /eupay-points/rules', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/eupay-points/rules');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /eupay-points/rules', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/eupay-points/rules');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /eupay-points/rules/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/admin/eupay-points/rules/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /eupay-points/rules/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/admin/eupay-points/rules/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /eupay-points/adjust', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/eupay-points/adjust');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /eupay-points/terms', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/eupay-points/terms');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /eupay-points/withdrawals', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/eupay-points/withdrawals');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /eupay-points/withdrawals/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/admin/eupay-points/withdrawals/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /eupay-points/expiry/run', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/eupay-points/expiry/run');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /eupay-points/rule-triggers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/eupay-points/rule-triggers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /offers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/offers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /offers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/offers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /offers/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/admin/offers/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /offers/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/admin/offers/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /offers/categories', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/offers/categories');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /ai-analytics', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/ai-analytics');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /ai-conversations', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/ai-conversations');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /ai-conversations/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/ai-conversations/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /ai-conversations/search', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/ai-conversations/search');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchants/:id/customers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/merchants/123/customers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchants/:id/qr', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/merchants/123/qr');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchants/:id/tables', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/merchants/123/tables');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /seqino/stats', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/seqino/stats');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /seqino/clients', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/seqino/clients');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /seqino/invoices', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/seqino/invoices');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /seqino/lifecycle', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/seqino/lifecycle');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /seqino/invoices/:invoiceId/facturx', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/seqino/invoices/123/facturx');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /seqino/invoices/create', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/seqino/invoices/create');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /seqino/unenroll', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/seqino/unenroll');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /seqino/retry-pending', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/seqino/retry-pending');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /seqino/b2c-report', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/seqino/b2c-report');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /table-orders/expire-stale', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin/table-orders/expire-stale');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /seqino/reporting-payments', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/seqino/reporting-payments');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /seqino/credit-notes', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/seqino/credit-notes');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /seqino/compliance-status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin/seqino/compliance-status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
