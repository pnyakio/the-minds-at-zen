import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { Request, Response } from 'express';

interface ErrorResponse {
  statusCode: number;
  error: string;
  code: string;
  message: string | string[];
  path: string;
  timestamp: string;
  requestId?: string;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const request = context.getRequest<Request & { id?: string }>();

    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const exceptionResponse =
      exception instanceof HttpException ? exception.getResponse() : undefined;
    const details =
      typeof exceptionResponse === 'object' && exceptionResponse !== null
        ? (exceptionResponse as Record<string, unknown>)
        : undefined;
    const error =
      (typeof details?.error === 'string' && details.error) ||
      (statusCode === HttpStatus.INTERNAL_SERVER_ERROR
        ? 'Internal Server Error'
        : 'Request Error');
    const message =
      (typeof details?.message === 'string' || Array.isArray(details?.message)
        ? (details.message as string | string[])
        : undefined) ??
      (typeof exceptionResponse === 'string'
        ? exceptionResponse
        : 'An unexpected error occurred');
    const code =
      (typeof details?.code === 'string' && details.code) ||
      error.replace(/\s+/g, '_').toUpperCase();

    const body: ErrorResponse = {
      statusCode,
      error,
      code,
      message,
      path: request.url,
      timestamp: new Date().toISOString(),
      ...(request.id ? { requestId: request.id } : {}),
    };

    response.status(statusCode).json(body);
  }
}
