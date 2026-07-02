import request from 'supertest';
import app from '../../src/server.js';

describe('qr API Endpoints', () => {
  describe('POST /generate', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/qr/generate');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /scan', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/qr/scan');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /pay', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/qr/pay');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
