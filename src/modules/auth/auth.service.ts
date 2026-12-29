import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { LoginRequestInput } from "./dto/request/_login-request.input";
import { RegisterRequestInput } from "./dto/request/_register-request.input";
import { TokenService } from "./token.service";
import { AuthRepo } from "./auth.repo";
import { AuthResponseInput } from "./dto/response";
import { Prisma } from "@infra/prisma/generated/client";

@Injectable()
export class AuthService {
	constructor(
    private readonly ar: AuthRepo,
    private readonly ts: TokenService,
	) {}

	async register(req: RegisterRequestInput, ipAddress: string): Promise<AuthResponseInput> {
    const email = req.email.trim().toLowerCase();

    try {
      const { account, refreshToken } = await this.ar.create({ ...req, email, }, ipAddress);

      return {
        access_token: this.ts.createAccess({ sub: account.id, email: account.email }),
        refresh_token: refreshToken
      }
    } catch (err) {
			if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002")
				throw new HttpException({
					status: HttpStatus.CONFLICT,
					title: "Ошибка регистрации",
          detail: "Пользователь с таким email уже зарегистрирован",
				}, HttpStatus.CONFLICT,);
			throw err;
		}
	}

	async login(req: LoginRequestInput, ipAddress: string): Promise<AuthResponseInput> {
		const account = await this.ar.findAccountByEmail(req.email.trim().toLocaleLowerCase());

		const hash = account?.passwordHash ?? (await this.ar.dummyHash);
		const isValid = await this.ar.comparePassword(hash, req.password);

		if (!account || !isValid)
			throw new HttpException(
				{
					status: HttpStatus.BAD_REQUEST,
					title: "Ошибка авторизации",
					detail: "Неверный логин или пароль"
				},
				HttpStatus.BAD_REQUEST
			);

		return {
      access_token: this.ts.createAccess({ sub: account.id, email: account.email }),
      refresh_token: await this.ts.createRefresh(account.id, ipAddress)
    };
	}

	async refresh(refresh_token: string, ipAddress: string) {
		return this.ts.refresh(refresh_token, ipAddress);
	}

 	logout(token: string) {
		return this.ts.logout(token);
	}
}
