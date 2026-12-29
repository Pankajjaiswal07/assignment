import type { FormEvent } from 'react';
import { calculateNights } from '../utils/dates';

export interface SearchFormProps {
  readonly city: string;
  readonly checkIn: string;
  readonly checkOut: string;
  readonly isLoading: boolean;
  readonly onCityChange: (value: string) => void;
  readonly onCheckInChange: (value: string) => void;
  readonly onCheckOutChange: (value: string) => void;
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  readonly onCancel: () => void;
}

export function SearchForm({
  city,
  checkIn,
  checkOut,
  isLoading,
  onCityChange,
  onCheckInChange,
  onCheckOutChange,
  onSubmit,
  onCancel,
}: SearchFormProps) {
  const nights = calculateNights(checkIn, checkOut);

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="city">City</label>
        <input
          id="city"
          name="city"
          type="text"
          placeholder="e.g. Paris, Tokyo, London"
          value={city}
          onChange={(e) => onCityChange(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>

      <div className="date-row">
        <div className="field">
          <label htmlFor="checkIn">Check-in Date</label>
          <input
            id="checkIn"
            name="checkIn"
            type="date"
            value={checkIn}
            onChange={(e) => onCheckInChange(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="checkOut">Check-out Date</label>
          <input
            id="checkOut"
            name="checkOut"
            type="date"
            value={checkOut}
            onChange={(e) => onCheckOutChange(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>
      </div>

      {nights !== null && (
        <p className="nights-hint">
          {nights} {nights === 1 ? 'night' : 'nights'} stay
        </p>
      )}

      <div className="actions">
        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? 'Searching...' : 'Find Best Rate'}
        </button>
        {isLoading && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
