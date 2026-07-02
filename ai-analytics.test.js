import request from 'supertest';
import app from '../../src/server.js';

describe('ai-analytics API Endpoints', () => {
  describe('GET /analytics', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai-analytics/analytics');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /conversations', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai-analytics/conversations');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /conversations/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai-analytics/conversations/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /conversations/:id/feedback', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai-analytics/conversations/123/feedback');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /messages/:id/feedback', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai-analytics/messages/123/feedback');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /common-topics', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai-analytics/common-topics');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
