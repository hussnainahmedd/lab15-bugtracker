import express from 'express';
import cors from 'cors';
import { createStore } from './store.js';
import { validateBug } from './validate.js';

export function createApp(store = createStore()) {
  const app = express();
  app.use(cors({ origin: ['http://localhost:5173'] }));
  app.use(express.json());

  app.use((req, _res, next) => {
    if (process.env.NODE_ENV !== 'test') {
      console.log(`${req.method} ${req.originalUrl}`);
    }
    next();
  });

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  app.get('/api/bugs', (req, res) => {
    const { status, severity, sprint, q, page, limit } = req.query;
    let items = store.list();
    if (status) items = items.filter((bug) => bug.status === status);
    if (severity) items = items.filter((bug) => bug.severity === severity);
    if (sprint) items = items.filter((bug) => String(bug.sprint) === String(sprint));
    if (q) {
      const needle = String(q).toLowerCase();
      items = items.filter((bug) => bug.title.toLowerCase().includes(needle));
    }
    if (page !== undefined || limit !== undefined) {
      const pageNumber = Math.max(1, Number(page) || 1);
      const pageSize = Math.min(50, Math.max(1, Number(limit) || 10));
      const total = items.length;
      const start = (pageNumber - 1) * pageSize;
      return res.json({
        items: items.slice(start, start + pageSize),
        page: pageNumber,
        limit: pageSize,
        total,
        pages: Math.max(1, Math.ceil(total / pageSize)),
      });
    }
    return res.json(items);
  });

  app.get('/api/bugs/:id', (req, res) => {
    const bug = store.get(req.params.id);
    if (!bug) return res.status(404).json({ message: `Bug ${req.params.id} not found` });
    return res.json(bug);
  });

  app.post('/api/bugs', (req, res) => {
    const { errors, value } = validateBug(req.body ?? {});
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    const bug = store.create(value);
    return res.status(201).location(`/api/bugs/${bug.id}`).json(bug);
  });

  app.put('/api/bugs/:id', (req, res) => {
    if (!store.get(req.params.id)) {
      return res.status(404).json({ message: `Bug ${req.params.id} not found` });
    }
    const { errors, value } = validateBug(req.body ?? {});
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    return res.json(store.update(req.params.id, value));
  });

  app.patch('/api/bugs/:id', (req, res) => {
    if (!store.get(req.params.id)) {
      return res.status(404).json({ message: `Bug ${req.params.id} not found` });
    }
    const { errors, value } = validateBug(req.body ?? {}, { partial: true });
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    return res.json(store.update(req.params.id, value));
  });

  app.delete('/api/bugs/:id', (req, res) => {
    if (!store.remove(req.params.id)) {
      return res.status(404).json({ message: `Bug ${req.params.id} not found` });
    }
    return res.status(204).end();
  });

  app.use('/api', (_req, res) => res.status(404).json({ message: 'Route not found' }));
  app.use((_req, res) => res.status(404).json({ message: 'Route not found' }));

  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ message: 'Invalid JSON body' });
    }
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  });

  return app;
}
