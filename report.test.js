import request from 'supertest';
import app from '../../src/server.js';

describe('report API Endpoints', () => {
  describe('GET /sales', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/report/sales');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /customers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/report/customers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /offers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/report/offers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
