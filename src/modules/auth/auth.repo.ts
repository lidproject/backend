import { Account } from "@infra/prisma/generated/client";
import { PrismaService } from "@infra/prisma/prisma.service";
import { Injectable } from "@nestjs/common";
import { normalizePhone } from "@shared/utils";
import argon2 from "argon2";
import { RegisterRequestInput } from "./dto/request";
import { TokenService } from "./token.service";

@Injectable()
export class AuthRepo {
	constructor(
		private readonly prisma: PrismaService,
		private readonly ts: TokenService
	) {}

	readonly dummyHash = argon2.hash("hash");

	async findAccountByEmail(email: string): Promise<Account | null> {
		return await this.prisma.account.findUnique({
			where: { email }
		});
	}

	async create(req: RegisterRequestInput, ipAddress: string) {
		const { email, phone, first_name, last_name, password } = req;
		const passwordHash = await argon2.hash(password);

		const { account, refreshToken } = await this.prisma.$transaction(async t => {
			const account = await t.account.create({
				data: {
					email,
					phone,
					phoneNormalized: normalizePhone(phone),
					passwordHash,
					user: {
						create: {
							firstName: first_name,
							lastName: last_name,
							status: "active",
							role: { connect: { name: "owner" } },
							settings: {
								create: {}
							},
							onboardingProgress: { create: {} }
						}
					}
				},
				select: {
					id: true,
					email: true
				}
			});

			const refreshToken = await this.ts.createRefresh(account.id, ipAddress, t);

			return { account, refreshToken };
		});

		return { account, refreshToken };
	}

	async comparePassword(hash: string | null, password: string): Promise<boolean> {
		if (!hash) return false;
		return await argon2.verify(hash, password);
	}
}
