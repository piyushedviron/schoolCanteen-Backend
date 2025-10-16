import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class CanteenJwtAuthGuard extends AuthGuard('canteen-jwt') {
  getRequest(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext()?.req;
    
    // Fallback to HTTP context if not GraphQL
    return request || context.switchToHttp().getRequest();
  }
}
