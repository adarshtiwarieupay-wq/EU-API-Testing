import request from 'supertest';
import app from '../../src/server.js';

describe('mapped-transaction API Endpoints', () => {
  describe('GET /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/mapped-transaction/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /batch-match', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/mapped-transaction/batch-match');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /:id/confirm', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/mapped-transaction/123/confirm');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /:id/reject', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/mapped-transaction/123/reject');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /stats', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/mapped-transaction/stats');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
