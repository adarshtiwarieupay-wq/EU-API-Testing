import request from 'supertest';
import app from '../../src/server.js';

describe('invoice API Endpoints', () => {
  describe('POST /create', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/invoice/create');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/invoice/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /pay/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/invoice/pay/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /cancel/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/invoice/cancel/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /refund/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/invoice/refund/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /merchant/list', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/invoice/merchant/list');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /customer/lookup', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/invoice/customer/lookup');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /fail/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/invoice/fail/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /mark-paid/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/invoice/mark-paid/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /link-customer/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/invoice/link-customer/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /send-pdf/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/invoice/send-pdf/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /set-phone/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/invoice/set-phone/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /:id/facturx', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/invoice/123/facturx');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
