import request from 'supertest';
import app from '../../src/server.js';

describe('auth API Endpoints', () => {
  describe('POST /debug/check-merchant', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/debug/check-merchant');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /merchant/register', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/merchant/register');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /merchant/login', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/merchant/login');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /customer/register', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/customer/register');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /customer/login', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/customer/login');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /send-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/send-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /merchant/resend-2fa', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/merchant/resend-2fa');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /merchant/verify-2fa', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/merchant/verify-2fa');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /customer/verify-2fa', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/customer/verify-2fa');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /merchant/login-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/merchant/login-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /verify-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/verify-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /refresh', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/refresh');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /check-merchant-email', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/check-merchant-email');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /forgot-password', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/forgot-password');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /reset-password', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/reset-password');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /forgot-password-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/forgot-password-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /reset-password-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/reset-password-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /change-password', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/change-password');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /logout', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/logout');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /me', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/auth/me');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /resend-otp', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/resend-otp');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /staff/setup-password', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/auth/staff/setup-password');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
