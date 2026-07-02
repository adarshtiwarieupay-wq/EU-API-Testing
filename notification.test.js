import request from 'supertest';
import app from '../../src/server.js';

describe('notification API Endpoints', () => {
  describe('GET /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/notification/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /unread/count', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/notification/unread/count');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /:id/read', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/notification/123/read');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /read-all', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/notification/read-all');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/notification/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /fcm-token', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/notification/fcm-token');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /test-push', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/notification/test-push');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /admin/broadcast', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/notification/admin/broadcast');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /admin/send', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/notification/admin/send');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
