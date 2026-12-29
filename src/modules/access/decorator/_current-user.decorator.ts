import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { Request } from "express";

export const CurrentUser = createParamDecorator((_: unknown, ctx: ExecutionContext) => {
	const req = ctx.switchToHttp().getRequest<Request>();
	if (!req.profile) throw new Error("CurrentUser requires LoadUserGuard");
	return req.profile;
});
