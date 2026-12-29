import { isSimulationMode } from '../api/searchHotels';
import type { SupplierModes, SupplierSimulationMode } from '../types';

const SIMULATION_MODE_OPTIONS: ReadonlyArray<{
  readonly value: SupplierSimulationMode;
  readonly label: string;
}> = [
  { value: 'normal', label: 'Normal' },
  { value: 'delay', label: 'Delay (1.5s)' },
  { value: 'timeout', label: 'Timeout (>5s)' },
  { value: 'flaky', label: 'Flaky (Fail 2x → OK)' },
  { value: 'empty', label: 'Empty ([])' },
  { value: 'error', label: 'Server Error (500)' },
];

export interface ChaosPanelProps {
  readonly supplierModes: SupplierModes;
  readonly disabled: boolean;
  readonly error: string | null;
  readonly onModeChange: (next: Partial<SupplierModes>) => void;
}

export function ChaosPanel({ supplierModes, disabled, error, onModeChange }: ChaosPanelProps) {
  const hasCustomModes =
    supplierModes.supplierA !== 'normal' || supplierModes.supplierB !== 'normal';

  return (
    <details className="chaos-panel">
      <summary>
        <span>Demo / Supplier Simulation Controls</span>
        {hasCustomModes && <span className="chaos-active-dot">Active</span>}
      </summary>
      <div className="chaos-body">
        <div className="chaos-grid">
          <div className="field">
            <label htmlFor="supplierAMode">Supplier A Behavior</label>
            <select
              id="supplierAMode"
              value={supplierModes.supplierA}
              onChange={(e) => {
                if (isSimulationMode(e.target.value)) {
                  onModeChange({ supplierA: e.target.value });
                }
              }}
              disabled={disabled}
            >
              {SIMULATION_MODE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="supplierBMode">Supplier B Behavior</label>
            <select
              id="supplierBMode"
              value={supplierModes.supplierB}
              onChange={(e) => {
                if (isSimulationMode(e.target.value)) {
                  onModeChange({ supplierB: e.target.value });
                }
              }}
              disabled={disabled}
            >
              {SIMULATION_MODE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        {hasCustomModes && (
          <button
            type="button"
            className="btn-reset"
            onClick={() => onModeChange({ supplierA: 'normal', supplierB: 'normal' })}
            disabled={disabled}
          >
            Reset both to Normal
          </button>
        )}
        {error && <p className="config-error">{error}</p>}
      </div>
    </details>
  );
}
