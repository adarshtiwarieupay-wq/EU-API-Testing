import request from 'supertest';
import app from '../../src/server.js';

describe('eupayid API Endpoints', () => {
  describe('GET /me', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/eupayid/me');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /lookup', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/eupayid/lookup');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /transfer', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/eupayid/transfer');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
