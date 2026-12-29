// import {
// 	Body,
// 	Controller,
// 	Get,
// 	HttpCode,
// 	HttpStatus,
// 	Param,
// 	Post,
// 	Req,
// 	UploadedFile,
// 	UseGuards,
// 	UseInterceptors
// } from "@nestjs/common";
// import { FileInterceptor } from "@nestjs/platform-express";
// import {
// 	ApiBearerAuth,
// 	ApiBody,
// 	ApiOperation,
// 	ApiResponse,
// 	ApiTags
// } from "@nestjs/swagger/dist/decorators";
// import { Scopes } from "@/access/decorator/scopes.decorator";
// import { CompanyGuard } from "@/access/guard/company.guard";
// import { ScopeGuard } from "@/access/guard/scope.guard";
// import { Authorization } from "@/auth/decorators/auth.decorator";
// import { Authorized } from "@/auth/decorators/authorized.decorator";
// import { AuthGuard } from "@/auth/guard/auth.guard";
// import { BufferedFile } from "@/minio/file.model";
// import { ConflictDto, NotFoundDto, UnAuthorizedDto } from "@/shared/dto/errors.dto";
// import { UploadAvatarDto } from "@/shared/dto/file-uploaddto";
// import { GlobalSuccessDto } from "@/shared/dto/global.dto";
// import { ChangePasswordDto } from "./dto/change-password.dto";
// import { MeDto } from "./dto/me.dto";
// import { UserDetailDto } from "./dto/user.dto";
// import { LoadUserGuard } from "./guard/user.guard";
// import { UserService } from "./user.service";
//
// @ApiTags("Личная информация")
// @Controller()
// export class UserController {
// 	constructor(private readonly userService: UserService) {}
//
// 	/**
//     --- ИНФОРМАЦИЯ О ПРОФИЛЕ ---
//   **/
// 	@Authorization()
// 	@ApiBearerAuth()
// 	@ApiOperation({ summary: "Инфо о профиле" })
// 	@ApiResponse({
// 		status: HttpStatus.OK,
// 		description: "success",
// 		type: MeDto
// 	})
// 	@ApiResponse({
// 		status: HttpStatus.UNAUTHORIZED,
// 		description: "unauthorized",
// 		type: UnAuthorizedDto
// 	})
// 	@HttpCode(HttpStatus.OK)
// 	@Get("me")
// 	getUser(@Authorized("id") userId: string) {
// 		return this.userService.findById(userId);
// 	}
//
// 	/**
//     --- ПОИСК ПОЛЬЗОВАТЕЛЯ ПО EMAIL ---
//   **/
// 	@ApiBearerAuth()
// 	@ApiOperation({ summary: "Получить пользователя по email" })
// 	@ApiResponse({
// 		status: HttpStatus.OK,
// 		description: "success",
// 		type: UserDetailDto
// 	})
// 	@ApiResponse({
// 		status: HttpStatus.UNAUTHORIZED,
// 		description: "unauthorized",
// 		type: UnAuthorizedDto
// 	})
// 	@ApiResponse({
// 		status: HttpStatus.NOT_FOUND,
// 		description: "not found",
// 		type: NotFoundDto
// 	})
// 	@ApiResponse({
// 		status: HttpStatus.CONFLICT,
// 		description: "conflict",
// 		type: ConflictDto
// 	})
// 	@Get("user/:email")
// 	@UseGuards(AuthGuard, LoadUserGuard, CompanyGuard, ScopeGuard)
// 	@Scopes("user-find:email")
// 	@HttpCode(HttpStatus.OK)
// 	getByEmail(@Req() req, @Param("email") email: string) {
// 		const companyId = req.user.companyId;
// 		return this.userService.findUserByEmil(email, companyId);
// 	}
//
// 	/**
//     --- ЗАГРУЗКА АВАТАРКИ ПРОФИЛЯ ---
//   **/
// 	@Authorization()
// 	@ApiBearerAuth()
// 	@ApiOperation({ summary: "Загрузить аватар" })
// 	@ApiBody({ type: UploadAvatarDto })
// 	@ApiResponse({
// 		status: HttpStatus.OK,
// 		description: "success",
// 		type: GlobalSuccessDto
// 	})
// 	@ApiResponse({
// 		status: HttpStatus.UNAUTHORIZED,
// 		description: "unauthorized",
// 		type: UnAuthorizedDto
// 	})
// 	@ApiResponse({
// 		status: HttpStatus.NOT_FOUND,
// 		description: "not found",
// 		type: NotFoundDto
// 	})
// 	@Post("user/avatar/:user_id")
// 	@UseInterceptors(FileInterceptor("file"))
// 	@HttpCode(HttpStatus.OK)
// 	upload(@UploadedFile() file: BufferedFile, @Param("user_id") userId: string) {
// 		return this.userService.uploadAvatar(file, userId);
// 	}
//
// 	/**
//     --- ПРАВА ДОСТУПА ---
//   **/
// 	@Authorization()
// 	@ApiBearerAuth()
// 	@ApiOperation({ summary: "Права доступа" })
// 	@ApiResponse({
// 		status: HttpStatus.OK,
// 		description: "success",
// 		type: GlobalSuccessDto
// 	})
// 	@ApiResponse({
// 		status: HttpStatus.UNAUTHORIZED,
// 		description: "unauthorized",
// 		type: UnAuthorizedDto
// 	})
// 	@ApiResponse({
// 		status: HttpStatus.NOT_FOUND,
// 		description: "not found",
// 		type: NotFoundDto
// 	})
// 	@Get("me/permission")
// 	// @UseGuards(AuthGuard)
// 	@HttpCode(HttpStatus.OK)
// 	getPermission(@Authorized("id") userId: string) {
// 		return this.userService.permission(userId);
// 	}
//
// 	@Post("me/change-password")
// 	@ApiOperation({ summary: "Изменение пароля" })
// 	@ApiBody({ type: ChangePasswordDto })
// 	@UseGuards(AuthGuard, LoadUserGuard)
// 	@HttpCode(HttpStatus.OK)
// 	login(@Body() dto: ChangePasswordDto, @Authorized("id") userId: string) {
// 		return this.userService.changePassword(dto, userId);
// 	}
// }
