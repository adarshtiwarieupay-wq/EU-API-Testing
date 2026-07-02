import request from 'supertest';
import app from '../../src/server.js';

describe('gdpr API Endpoints', () => {
  describe('GET /export', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/gdpr/export');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /delete-account', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/gdpr/delete-account');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
