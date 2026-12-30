import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = 'Internal server error';

    // NestJS HttpException
    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();

      const errorResponse = exception.getResponse();

      if (typeof errorResponse === 'string') {
        message = errorResponse;
      } else if (
        typeof errorResponse === 'object' &&
        errorResponse !== null &&
        'message' in errorResponse
      ) {
        message = errorResponse.message as string | string[];
      }
    }

    // Mongoose and MongoDB errors
    else if (exception instanceof Error) {
      const mongoError = exception as Error & {
        code?: number;
      };

      if (mongoError.name === 'CastError') {
        statusCode = HttpStatus.BAD_REQUEST;
        message = 'Invalid ID or value format';
      } else if (mongoError.code === 11000) {
        statusCode = HttpStatus.CONFLICT;
        message = 'Duplicate value already exists';
      } else {

        //Unexpected server error
        this.logger.error(
          'Unexpected server error',
          exception.stack,
        );
      }
    } else {
      this.logger.error('Unknown exception occurred');
    }

    // Consistent response for every error
    response.status(statusCode).json({
      statusCode,
      message,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}