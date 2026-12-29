import {
	type CanActivate,
	type ExecutionContext,
	HttpException,
	HttpStatus,
	Injectable
} from "@nestjs/common";
import { type Request } from "express";
import { verifyToken } from "../_verify-user-token.util";
import { TokenService } from "../token.service";

@Injectable()
export class AuthGuard implements CanActivate {
	constructor(private readonly ts: TokenService) {}

	async canActivate(ctx: ExecutionContext) {
		const req = ctx.switchToHttp().getRequest<Request>();

		const token = this.getToken(req);

		if (!token)
			throw new HttpException(
				{
					status: HttpStatus.UNAUTHORIZED,
					title: "Сессия истекла",
					detail: "Срок вашей сессии истек. Пожалуйста, войдите в систему снова"
				},
				HttpStatus.UNAUTHORIZED
			);

		try {
			const account = await this.ts.verifyAccess(token);
			req.user = { id: account.sub, email: account.email };
		} catch {
			throw new HttpException(
				{
					status: HttpStatus.UNAUTHORIZED,
					title: "Сессия истекла",
					detail: "Срок вашей сессии истек. Пожалуйста, войдите в систему снова"
				},
				HttpStatus.UNAUTHORIZED
			);
		}

		return true;
	}

	private getToken(req: Request): string {
		const [type, token] = req.headers.authorization?.split(" ") ?? [];

		if (type !== "Bearer" || !token)
			throw new HttpException(
				{
					status: HttpStatus.UNAUTHORIZED,
					title: "Сессия истекла",
					detail: "Срок вашей сессии истек. Пожалуйста, войдите в систему снова"
				},
				HttpStatus.UNAUTHORIZED
			);

		return token;
	}
}
