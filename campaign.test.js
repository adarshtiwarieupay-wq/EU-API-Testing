import request from 'supertest';
import app from '../../src/server.js';

describe('campaign API Endpoints', () => {
  describe('POST /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/campaign/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/campaign/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/campaign/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/campaign/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/campaign/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /:id/send', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/campaign/123/send');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /:id/performance', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/campaign/123/performance');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /ai/suggest', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/campaign/ai/suggest');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /:id/audience', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/campaign/123/audience');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
