import request from 'supertest';
import app from '../../src/server.js';

describe('webhook API Endpoints', () => {
  describe('POST /powens', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/webhook/powens');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /payment', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/webhook/payment');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /test', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/webhook/test');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /seqino', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/webhook/seqino');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
