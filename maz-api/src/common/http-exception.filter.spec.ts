import { HttpException, HttpStatus } from '@nestjs/common';
import { HttpExceptionFilter } from './http-exception.filter';

describe('HttpExceptionFilter', () => {
  it('serializes safe, stable details from an HTTP exception', () => {
    const response = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const request = { url: '/v1/example', id: 'request-123' };
    const host = {
      switchToHttp: () => ({
        getResponse: () => response,
        getRequest: () => request,
      }),
    };

    new HttpExceptionFilter().catch(
      new HttpException(
        { statusCode: 400, error: 'Bad Request', code: 'INVALID_INPUT', message: ['required'] },
        HttpStatus.BAD_REQUEST,
      ),
      host as never,
    );

    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 400,
        code: 'INVALID_INPUT',
        message: ['required'],
        path: '/v1/example',
        requestId: 'request-123',
      }),
    );
  });

  it('does not expose unknown exception details to clients', () => {
    const response = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const host = {
      switchToHttp: () => ({
        getResponse: () => response,
        getRequest: () => ({ url: '/v1/example' }),
      }),
    };

    new HttpExceptionFilter().catch(new Error('private database detail'), host as never);

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        error: 'Internal Server Error',
        message: 'An unexpected error occurred',
      }),
    );
  });
});
