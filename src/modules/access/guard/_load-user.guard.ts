import { UserService } from "@modules/user/user.service";
import { CanActivate, type ExecutionContext, Injectable } from "@nestjs/common";
import type { Request } from "express";
import { forbidden } from "../forbidden";

@Injectable()
export class LoadUserGuard implements CanActivate {
	constructor(private readonly us: UserService) {}

	async canActivate(ctx: ExecutionContext) {
		const req = ctx.switchToHttp().getRequest<Request>();

		const profile = await this.us.findByAccountId(req.user!.id);

		if (!profile) throw forbidden();
		req.profile = profile;

		return true;
	}
}
