import type { BestHotelRate, SupplierSummary } from '../types';
import { SupplierPill } from './SupplierPill';

const TEMPORAL_UI_BASE_URL =
  (import.meta.env.VITE_TEMPORAL_UI_URL as string | undefined) ?? 'http://localhost:8233';

export interface ResultCardProps {
  readonly hotel: BestHotelRate;
  readonly durationMs?: number;
  readonly workflowId?: string;
  readonly supplierSummaries: readonly SupplierSummary[];
}

export function ResultCard({
  hotel,
  durationMs,
  workflowId,
  supplierSummaries,
}: ResultCardProps) {
  return (
    <div className="result-card" data-testid="hotel-result">
      <div className="result-header">
        <span className="result-badge">Best Rate Found</span>
        {durationMs !== undefined && <span className="meta-timing">{durationMs} ms</span>}
      </div>
      <h2 className="hotel-name">{hotel.name}</h2>
      <dl className="result-grid">
        <div>
          <dt>Price</dt>
          <dd className="price">${hotel.price.toFixed(2)}</dd>
        </div>
        <div>
          <dt>Supplier</dt>
          <dd>{hotel.supplier}</dd>
        </div>
      </dl>

      {supplierSummaries.length > 0 && (
        <div className="supplier-pills">
          {supplierSummaries.map((summary) => (
            <SupplierPill key={summary.supplier} summary={summary} winner={hotel.supplier} />
          ))}
        </div>
      )}

      {workflowId && (
        <div className="workflow-meta">
          <span>Workflow:</span>{' '}
          <a
            href={`${TEMPORAL_UI_BASE_URL}/namespaces/default/workflows/${workflowId}`}
            target="_blank"
            rel="noreferrer"
          >
            {workflowId}
          </a>
        </div>
      )}
    </div>
  );
}
