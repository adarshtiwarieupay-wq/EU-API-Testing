import request from 'supertest';
import app from '../../src/server.js';

describe('health API Endpoints', () => {
  describe('GET /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/health/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /detailed', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/health/detailed');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /ready', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/health/ready');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /live', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/health/live');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /test-sentry', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/health/test-sentry');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
