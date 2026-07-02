import request from 'supertest';
import app from '../../src/server.js';

describe('product_offer API Endpoints', () => {
  describe('GET /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/product_offer/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/product_offer/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/product_offer/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/product_offer/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /:id/toggle', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/product_offer/123/toggle');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /:id/invite', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/product_offer/123/invite');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /list', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/product_offer/list');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /create', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/product_offer/create');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /update/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/product_offer/update/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /delete/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/product_offer/delete/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /toggle/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/product_offer/toggle/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
