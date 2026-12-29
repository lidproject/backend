import { Prisma } from "@infra/prisma/generated/client";
import { PrismaService } from "@infra/prisma/prisma.service";
import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { randomBytes } from "crypto";
import { AuthResponseInput } from "./dto/response";
import { JwtPayload } from "./types/jwt.payload";

@Injectable()
export class TokenService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly jwt: JwtService
	) {}
	private readonly REFRESH_TOKEN_TTL: number = 30;

	async refresh(token: string, ipAddress: string): Promise<AuthResponseInput> {
		const session = await this.prisma.session.findFirst({
			where: { token },
			select: { id: true, accountId: true, expiresAt: true, account: { select: { email: true } } }
		});

		if (!session || (session.expiresAt < new Date() && !ipAddress))
			throw new HttpException(
				{
					status: HttpStatus.NOT_FOUND,
					title: "Токен не нействителен",
					detail: "Refresh token не найден или недействителен"
				},
				HttpStatus.NOT_FOUND
			);

		const refreshToken = await this.prisma.$transaction(async t => {
			const { count } = await t.session.deleteMany({ where: { id: session.id } });

			if (!count)
				throw new HttpException(
					{
						status: HttpStatus.UNAUTHORIZED,
						title: "Ошибка обновления токена",
						detail: "Срок действия refresh token истек. Необходимо повторно войти в систему"
					},
					HttpStatus.UNAUTHORIZED
				);

			return this.createRefresh(session.accountId, ipAddress, t);
		});

		return {
			access_token: this.createAccess({ sub: session.accountId, email: session.account.email }),
			refresh_token: refreshToken
		};
	}

	async createRefresh(
		accountId: string,
		ipAddress: string,
		t: Prisma.TransactionClient = this.prisma
	): Promise<string> {
		const token = randomBytes(64).toString("hex");

		const expiresAt = new Date(Date.now() + this.REFRESH_TOKEN_TTL * 24 * 60 * 60 * 1000);

		await t.session.create({
			data: {
				token,
				accountId,
				ipAddress,
				expiresAt
			}
		});

		return token;
	}

	createAccess(payload: JwtPayload): string {
		return this.jwt.sign(payload, { expiresIn: "15m" });
	}

	async logout(token: string) {
		if (token) await this.prisma.session.deleteMany({ where: { token } });

		return { success: true };
	}

  async verifyAccess(token: string): Promise<JwtPayload> {
    const payload = await this.jwt.verifyAsync<JwtPayload>(token);
    return payload;
  }
}
