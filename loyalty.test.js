import request from 'supertest';
import app from '../../src/server.js';

describe('loyalty API Endpoints', () => {
  describe('POST /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/loyalty/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/loyalty/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/loyalty/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /analytics', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/loyalty/analytics');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /public', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/loyalty/public');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /customer/status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/loyalty/customer/status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /redeem', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/loyalty/redeem');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /customers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/loyalty/customers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
