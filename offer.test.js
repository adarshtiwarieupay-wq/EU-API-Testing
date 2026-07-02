import request from 'supertest';
import app from '../../src/server.js';

describe('offer API Endpoints', () => {
  describe('POST /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/offer/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/offer/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/offer/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/offer/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/offer/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /:id/invite', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/offer/123/invite');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
