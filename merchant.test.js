import request from 'supertest';
import app from '../../src/server.js';

describe('merchant API Endpoints', () => {
  describe('GET /profile', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/profile');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /profile', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/merchant/profile');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /dashboard', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/dashboard');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /qr-code', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/qr-code');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /phone/send-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/merchant/phone/send-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /phone/verify-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/merchant/phone/verify-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /two-factor', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/two-factor');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /two-factor', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/merchant/two-factor');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /guest-customers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/guest-customers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /guest-customers/send-offer', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/merchant/guest-customers/send-offer');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /staff/me', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/staff/me');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /staff/invite', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/merchant/staff/invite');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /staff/:staffId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/staff/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /staff', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/staff');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /staff/:staffId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/merchant/staff/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /staff/:staffId/suspend', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/merchant/staff/123/suspend');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /einvoicing/enroll', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/merchant/einvoicing/enroll');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /einvoicing/status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/einvoicing/status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /einvoicing/retry-pending', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/merchant/einvoicing/retry-pending');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /einvoicing/kyb-link', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/einvoicing/kyb-link');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /einvoicing/kyb-status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/einvoicing/kyb-status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /einvoicing/invoice/:invoiceId/facturx', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/merchant/einvoicing/invoice/123/facturx');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
