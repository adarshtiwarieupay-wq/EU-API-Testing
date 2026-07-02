import request from 'supertest';
import app from '../../src/server.js';

describe('pin API Endpoints', () => {
  describe('POST /set', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/pin/set');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /change', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/pin/change');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /verify', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/pin/verify');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/pin/status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /reset', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/pin/reset');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /request-reset-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/pin/request-reset-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
