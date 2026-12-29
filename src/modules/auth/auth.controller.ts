import {
	Body,
	Controller,
	Get,
	HttpCode,
	HttpException,
	HttpStatus,
	Post,
	Req,
	Res
} from "@nestjs/common";
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { Ip } from "@shared/decorators";
import { UnAuthorizedDto } from "@shared/dto/errors.dto";
import { GlobalSuccessDto } from "@shared/dto/global.dto";
import type { Request, Response } from "express";
import { AuthService } from "./auth.service";
import { Protected } from "./decorators";
import { LoginRequestInput, RegisterRequestInput } from "./dto/request";
import { AuthResponseInput } from "./dto/response";
import { CompanyAccess, CurrentUser, WithUser } from "@modules/access/decorator";
import type { UserPrivate } from "@modules/user/types/user.type";

@ApiTags("AUTH")
@Controller()
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@CompanyAccess()
	@Get("test")
	@HttpCode(HttpStatus.OK)
	test(@CurrentUser() user: UserPrivate) {
		return user;
	}

	@Post("auth/register")
	@ApiOperation({ summary: "Регистрация" })
	@ApiBody({ type: RegisterRequestInput })
	@ApiResponse({
		status: HttpStatus.CREATED,
		description: "success",
		type: AuthResponseInput
	})
	@HttpCode(HttpStatus.CREATED)
	async register(
		@Body() dto: RegisterRequestInput,
		@Res({ passthrough: true }) res: Response,
		@Ip() userIp
	) {
		const { access_token, refresh_token } = await this.authService.register(dto, userIp);

		res.cookie("refresh_token", refresh_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			path: "/auth",
			maxAge: 30 * 24 * 60 * 60 * 1000
		});

		return { access_token };
	}

	@Post("auth/login")
	@ApiOperation({ summary: "Авторизация" })
	@ApiBody({ type: LoginRequestInput })
	@ApiResponse({
		status: HttpStatus.OK,
		description: "success",
		type: AuthResponseInput
	})
	@HttpCode(HttpStatus.OK)
	async login(
		@Body() dto: LoginRequestInput,
		@Res({ passthrough: true }) res: Response,
		@Ip() userIp
	) {
		const { access_token, refresh_token } = await this.authService.login(dto, userIp);

		res.cookie("refresh_token", refresh_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			path: "/auth",
			maxAge: 30 * 24 * 60 * 60 * 1000
		});

		return { access_token };
	}

	@ApiOperation({ summary: "Refresh" })
	@ApiResponse({
		status: HttpStatus.OK,
		description: "success",
		type: AuthResponseInput
	})
	@Post("auth/refresh")
	@HttpCode(HttpStatus.OK)
	async refresh(
		@Req() req: Request,
		@Res({ passthrough: true }) res: Response,
		@Ip() userIp: string
	) {
		const token = req.cookies.refresh_token as string | undefined;

		if (!token)
			throw new HttpException(
				{
					status: HttpStatus.UNAUTHORIZED,
					message: "Сессия истекла"
				},
				HttpStatus.UNAUTHORIZED
			);

		const { access_token, refresh_token } = await this.authService.refresh(token, userIp);

		res.cookie("refresh_token", refresh_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			path: "/auth",
			maxAge: 30 * 24 * 60 * 60 * 1000
		});

		return { access_token };
	}

	@ApiBearerAuth()
	@ApiOperation({ summary: "Проверка авторизации" })
	@ApiResponse({
		status: HttpStatus.OK,
		description: "success",
		type: GlobalSuccessDto
	})
	@ApiResponse({
		status: HttpStatus.UNAUTHORIZED,
		description: "unauthorized",
		type: UnAuthorizedDto
	})
	@Protected()
	@Get("check/auth")
	@HttpCode(HttpStatus.OK)
	checkAuth() {
		return { success: true };
	}

	@ApiOperation({ summary: "Выход" })
	@ApiResponse({
		status: HttpStatus.OK,
		description: "success",
		type: GlobalSuccessDto
	})
	@Protected()
	@Post("auth/logout")
	@HttpCode(HttpStatus.OK)
	async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
		const token = req.cookies?.refresh_token as string | undefined;
		res.clearCookie("refresh_token", { path: "/auth" });
		if (token) await this.authService.logout(token);
		return { success: true };
	}
}
