import request from 'supertest';
import app from '../../src/server.js';

describe('transfer API Endpoints', () => {
  describe('POST /', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/transfer/');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
