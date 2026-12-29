import type { SearchUiState } from '../types';
import { ResultCard } from './ResultCard';

const TEMPORAL_UI_BASE_URL =
  (import.meta.env.VITE_TEMPORAL_UI_URL as string | undefined) ?? 'http://localhost:8233';

export interface StatusBannerProps {
  readonly state: SearchUiState;
}

export function StatusBanner({ state }: StatusBannerProps) {
  return (
    <section className="status-area" aria-live="polite">
      {state.kind === 'loading' && (
        <div className="banner banner-info" role="status">
          <span className="spinner" aria-hidden="true" />
          <span>Comparing rates across suppliers...</span>
        </div>
      )}

      {state.kind === 'found' && (
        <ResultCard
          hotel={state.hotel}
          durationMs={state.durationMs}
          workflowId={state.workflowId}
          supplierSummaries={state.supplierSummaries}
        />
      )}

      {state.kind === 'empty' && (
        <div className="banner banner-neutral" role="status">
          <div>
            <div>{state.message}</div>
            {state.workflowId && (
              <div className="workflow-meta">
                <span>Workflow:</span>{' '}
                <a
                  href={`${TEMPORAL_UI_BASE_URL}/namespaces/default/workflows/${state.workflowId}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {state.workflowId}
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {state.kind === 'cancelled' && (
        <div className="banner banner-neutral" role="status">
          {state.message}
        </div>
      )}

      {state.kind === 'error' && (
        <div className="banner banner-error" role="alert">
          <strong>Search failed:</strong> {state.message}
        </div>
      )}
    </section>
  );
}
