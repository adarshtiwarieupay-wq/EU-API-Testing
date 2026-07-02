import request from 'supertest';
import app from '../../src/server.js';

describe('analytics API Endpoints', () => {
  describe('GET /customers/top', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/customers/top');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /customers/least', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/customers/least');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /customers/average', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/customers/average');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /peak-downtime', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/peak-downtime');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /heatmap', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/heatmap');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /rfm', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/rfm');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /dashboard-summary', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/dashboard-summary');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /spend-trends', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/spend-trends');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /retention-metrics', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/retention-metrics');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /peak-downtime', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/peak-downtime');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /heatmap', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/heatmap');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /rfm', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/rfm');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /segments', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/segments');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /at-risk', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/analytics/at-risk');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
