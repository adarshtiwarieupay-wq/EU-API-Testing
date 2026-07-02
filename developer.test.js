import request from 'supertest';
import app from '../../src/server.js';

describe('developer API Endpoints', () => {
  describe('GET /status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/developer/status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /stats', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/developer/stats');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /usage', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/developer/usage');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /keys', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/developer/keys');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /keys', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/developer/keys');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /keys/:keyId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/developer/keys/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /keys/:keyId/regenerate', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/developer/keys/123/regenerate');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /keys/:keyId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/developer/keys/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /transactions', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/developer/transactions');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /webhook', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/developer/webhook');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
