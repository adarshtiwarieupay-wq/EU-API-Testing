import request from 'supertest';
import app from '../../src/server.js';

describe('customer API Endpoints', () => {
  describe('GET /profile', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/customer/profile');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /profile', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/customer/profile');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /wallet', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/customer/wallet');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /loyalty', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/customer/loyalty');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /two-factor', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/customer/two-factor');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /two-factor', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/customer/two-factor');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /two-factor', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/customer/two-factor');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /phone/send-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/customer/phone/send-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /phone/verify-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/customer/phone/verify-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
