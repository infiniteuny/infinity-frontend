import { FetchError, ResponseError } from '@goauthentik/api';
import {
  BadRequestError,
  ForbiddenError,
  HttpError,
  InternalServerError,
  NotFoundError,
  UnauthorizedError,
  UnprocessableContentError,
  ValidationError,
} from '@infiniteuny/infinity-domain';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export async function handleAuthentikError(error: unknown): Promise<Error> {
  if (error instanceof ResponseError) {
    let data: unknown;
    let message = error.response.statusText || error.message;

    try {
      data = await error.response.clone().json();
      if (isRecord(data)) {
        if (typeof data.detail === 'string' && data.detail.length > 0) {
          message = data.detail;
        } else if (typeof data.message === 'string' && data.message.length > 0) {
          message = data.message;
        }
      }
    } catch {
      // Response body is not JSON; keep default message
    }

    switch (error.response.status) {
      case 400:
        return new BadRequestError(message, data);
      case 401:
        return new UnauthorizedError(message, data);
      case 403:
        return new ForbiddenError(message, data);
      case 404:
        return new NotFoundError(message, data);
      case 422: {
        const details = isRecord(data) && isRecord(data.details) ? data.details : undefined;
        if (details) {
          return new ValidationError(message, details as Record<string, string[]>);
        }

        return new UnprocessableContentError(message, data);
      }
      case 500:
        return new InternalServerError(message, data);
      default:
        return new HttpError(message, error.response.status || 500, data);
    }
  }

  if (error instanceof FetchError) {
    return error.cause;
  }

  return error instanceof Error ? error : new Error(String(error));
}
