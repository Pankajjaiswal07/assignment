import type { NextFunction, Request, Response } from 'express';
import { WorkflowFailedError } from '@temporalio/client';
import { logger } from '../utils/logger';

export function extractErrorMessage(err: unknown): string {
  if (err instanceof WorkflowFailedError) {
    if (err.cause instanceof Error && err.cause.message) {
      return err.cause.message;
    }
    return err.message;
  }
  if (err instanceof Error) {
    return err.message;
  }
  return 'Unexpected server error';
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ error: 'Malformed JSON request body' });
    return;
  }
  const message = extractErrorMessage(err);
  logger.error('unhandled_http_error', { message });
  if (!res.writableEnded) {
    res.status(500).json({ error: 'Internal server error' });
  }
}
