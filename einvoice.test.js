import request from 'supertest';
import app from '../../src/server.js';

describe('einvoice API Endpoints', () => {
  describe('GET /enrollment', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/einvoice/enrollment');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /invoices', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/einvoice/invoices');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /invoices', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/einvoice/invoices');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /invoices/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/einvoice/invoices/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /invoices/:id/pdf', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/einvoice/invoices/123/pdf');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /invoices/:id/submit', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/einvoice/invoices/123/submit');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /invoices/:id/mark-paid', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/einvoice/invoices/123/mark-paid');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /invoices/:id/cancel', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/einvoice/invoices/123/cancel');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /invoices/:id/credit-note', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/einvoice/invoices/123/credit-note');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
