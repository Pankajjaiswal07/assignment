import cors from 'cors';
import express, { type Express, type Request, type Response } from 'express';
import { errorHandler } from './middleware/errorHandler';
import { createApiRouter } from './routes/apiRouter';
import {
  createMockSupplierRouter,
  type SupplierBehaviorOptions,
} from './suppliers/mockSupplierRouter';
import type { HotelSearchExecutor } from './temporal/client';

export interface CreateAppOptions {
  readonly executor: HotelSearchExecutor;
  readonly supplierAConfig?: SupplierBehaviorOptions;
  readonly supplierBConfig?: SupplierBehaviorOptions;
}

export function createApp(options: CreateAppOptions): {
  app: Express;
  supplierA: ReturnType<typeof createMockSupplierRouter>;
  supplierB: ReturnType<typeof createMockSupplierRouter>;
} {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '16kb' }));

  const supplierA = createMockSupplierRouter('Supplier A', options.supplierAConfig);
  const supplierB = createMockSupplierRouter('Supplier B', options.supplierBConfig);

  app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.use('/supplierA', supplierA.router);
  app.use('/supplierB', supplierB.router);
  app.use('/api', createApiRouter({ executor: options.executor, supplierA, supplierB }));

  app.use(errorHandler);

  return { app, supplierA, supplierB };
}
