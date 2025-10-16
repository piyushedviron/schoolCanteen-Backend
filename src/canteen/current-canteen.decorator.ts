import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const CurrentCanteen = createParamDecorator(
  (data: unknown, context: ExecutionContext) => {
    // Try GraphQL context first
    const gqlContext = GqlExecutionContext.create(context);
    const gqlReq = gqlContext.getContext()?.req;
    
    if (gqlReq?.user) {
      return gqlReq.user;  // Now contains { canteenId, email } from strategy
    }
    
    // Fallback to HTTP context
    const httpReq = context.switchToHttp().getRequest();
    return httpReq?.user;
  },
);
