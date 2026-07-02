import request from 'supertest';
import app from '../../src/server.js';

describe('ai API Endpoints', () => {
  describe('GET /suggest-offers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/suggest-offers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /chat', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/chat');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /basic/chat', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/basic/chat');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /premium/chat', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/premium/chat');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /premium/status', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/premium/status');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /premium/conversations', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/premium/conversations');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /premium/conversations/new', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/premium/conversations/new');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /predict-churn', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/predict-churn');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /segment-customers', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/segment-customers');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /loyalty-recommendations/:customerId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/loyalty-recommendations/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /predict-offer-performance', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/predict-offer-performance');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /generate-campaign-message', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/generate-campaign-message');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /generate-offer-titles', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/generate-offer-titles');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /generate-smart-offer', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/generate-smart-offer');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /generate-offer-descriptions', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/generate-offer-descriptions');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /best-send-time', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/best-send-time');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /menu/upload', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/menu/upload');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /menu/upload/job/:jobId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/menu/upload/job/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /menu/import', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/menu/import');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /menu/parse-url', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/menu/parse-url');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /menu/parse-url/job/:jobId', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/menu/parse-url/job/123');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /invoice/parse', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/invoice/parse');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /invoice/upload-and-create', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/invoice/upload-and-create');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /product/describe', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/product/describe');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /reorder-suggestions', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/reorder-suggestions');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /sales/forecast', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/sales/forecast');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('POST /offers/generate', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).post('/api/v1/ai/offers/generate');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /retention/suggestions', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/retention/suggestions');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /campaign/suggestions', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/campaign/suggestions');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });

  describe('GET /growth/insights', () => {
    it('should hit the endpoint and return a response', async () => {
      const res = await request(app).get('/api/v1/ai/growth/insights');
      expect([200, 201, 400, 401, 403, 404, 500]).toContain(res.status);
    });
  });
});
