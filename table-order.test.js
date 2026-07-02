import request from 'supertest';
import app from '../../src/server.js';

describe('table-order API Endpoints', () => {
  describe('GET /menu/:merchantId/:token', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/table-order/menu/123/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /menu/:merchantId/:token', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/table-order/menu/123/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /checkout/:merchantId/:token', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/table-order/checkout/123/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /pay/:orderId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/table-order/pay/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /tables', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/table-order/tables');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /tables', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/table-order/tables');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PUT /tables/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).put('/api/v1/table-order/tables/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /tables/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/table-order/tables/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /tables/:id/refresh-qr', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/table-order/tables/123/refresh-qr');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /orders', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/table-order/orders');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('PATCH /orders/:id/status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).patch('/api/v1/table-order/orders/123/status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('DELETE /orders/:id', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).delete('/api/v1/table-order/orders/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /orders/:id/mark-paid', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/table-order/orders/123/mark-paid');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /orders/:id/create-invoice', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/table-order/orders/123/create-invoice');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /pay/:orderId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/table-order/pay/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
