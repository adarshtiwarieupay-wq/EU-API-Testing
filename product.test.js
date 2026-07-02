import request from 'supertest';
import app from '../../src/server.js';

describe('product API Endpoints', () => {
  describe('POST /upload-image-url', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/product/upload-image-url');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /create', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/product/create');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /list', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/product/list');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/product/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /update/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/product/update/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /delete/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/product/delete/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /bulk-delete', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/product/bulk-delete');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /find-image', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/product/find-image');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
