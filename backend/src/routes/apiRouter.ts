import { Router } from 'express';
import { createSearchHotelsHandler } from '../controllers/hotelSearchController';
import { createSupplierConfigHandlers } from '../controllers/supplierConfigController';
import type { createMockSupplierRouter } from '../suppliers/mockSupplierRouter';
import type { HotelSearchExecutor } from '../temporal/client';

type MockSupplierHandle = ReturnType<typeof createMockSupplierRouter>;

export interface ApiRouterDeps {
  readonly executor: HotelSearchExecutor;
  readonly supplierA: MockSupplierHandle;
  readonly supplierB: MockSupplierHandle;
}

export function createApiRouter(deps: ApiRouterDeps): Router {
  const router = Router();
  const supplierConfig = createSupplierConfigHandlers(deps.supplierA, deps.supplierB);

  router.post('/search-hotels', createSearchHotelsHandler(deps.executor));
  router.get('/suppliers/config', supplierConfig.getConfig);
  router.post('/suppliers/config', supplierConfig.updateConfig);

  return router;
}
