import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const CurrentStudent = createParamDecorator(
  (data: unknown, context: ExecutionContext) => {
    // Try GraphQL context first
    const gqlContext = GqlExecutionContext.create(context);
    const gqlReq = gqlContext.getContext()?.req;
    console.log('gqlReq', gqlReq.user);

    if (gqlReq?.user) {
      return gqlReq.user;
    }

    // Fallback to HTTP context
    const httpReq = context.switchToHttp().getRequest();
    return httpReq?.user;
  },
);
