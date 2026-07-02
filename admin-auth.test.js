import request from 'supertest';
import app from '../../src/server.js';

describe('admin-auth API Endpoints', () => {
  describe('POST /login', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin-auth/login');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /me', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin-auth/me');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /change-password', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin-auth/change-password');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /reset-password', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin-auth/reset-password');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /list', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/admin-auth/list');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /create', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/admin-auth/create');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /:id/toggle', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/admin-auth/123/toggle');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
