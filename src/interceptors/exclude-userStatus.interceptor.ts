import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class ExcludeUserStatusInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(map((data) => this.excludeUserStatus(data)));
  }

  private excludeUserStatus(data: any): unknown {
    if (!data) {
      return data;
    }

    if (Array.isArray(data)) {
      return data.map((element) => this.excludeUserStatus(element));
    }

    const { isAdmin, ...rest } = data;

    return rest;
  }
}
