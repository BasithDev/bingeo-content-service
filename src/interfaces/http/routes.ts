import { Hono } from 'hono';
import { apiRouter } from '../../container';
import { HttpStatus } from './constants/http-status.enum';
import { globalErrorHandler } from './middleware/error.middleware';

export const app = new Hono();

app.use('*', globalErrorHandler);
app.get('/health', (c) => c.json({ status: 'ok', service: 'content-service' }, HttpStatus.OK));
app.route('/api', apiRouter);
app.notFound((c) => c.json({ error: `Route not found: ${c.req.method} ${c.req.path}` }, 404));
