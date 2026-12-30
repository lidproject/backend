import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { UserService } from "./user.service";

@ApiTags("USER")
@Controller()
export class UserController {
	constructor(private readonly us: UserService) {}

	/**
    --- ИНФОРМАЦИЯ О ПРОФИЛЕ ---
  **/
	// @Authorization()
	// @ApiBearerAuth()
	// @ApiOperation({ summary: "Инфо о профиле" })
	// @ApiResponse({
	// 	status: HttpStatus.OK,
	// 	description: "success",
	// 	type: MeDto
	// })
	// @ApiResponse({
	// 	status: HttpStatus.UNAUTHORIZED,
	// 	description: "unauthorized",
	// 	type: UnAuthorizedDto
	// })
	// @HttpCode(HttpStatus.OK)
	// @Get("me")
	// getUser(@Authorized("id") userId: string) {
	// 	return this.userService.findById(userId);
	// }

	/**
    --- ПОИСК ПОЛЬЗОВАТЕЛЯ ПО EMAIL ---
  **/
	// @ApiBearerAuth()
	// @ApiOperation({ summary: "Получить пользователя по email" })
	// @ApiResponse({
	// 	status: HttpStatus.OK,
	// 	description: "success",
	// 	type: UserDetailDto
	// })
	// @ApiResponse({
	// 	status: HttpStatus.UNAUTHORIZED,
	// 	description: "unauthorized",
	// 	type: UnAuthorizedDto
	// })
	// @ApiResponse({
	// 	status: HttpStatus.NOT_FOUND,
	// 	description: "not found",
	// 	type: NotFoundDto
	// })
	// @ApiResponse({
	// 	status: HttpStatus.CONFLICT,
	// 	description: "conflict",
	// 	type: ConflictDto
	// })
	// @Get("user/:email")
	// @UseGuards(AuthGuard, LoadUserGuard, CompanyGuard, ScopeGuard)
	// @Scopes("user-find:email")
	// @HttpCode(HttpStatus.OK)
	// getByEmail(@Req() req, @Param("email") email: string) {
	// 	const companyId = req.user.companyId;
	// 	return this.userService.findUserByEmil(email, companyId);
	// }

	/**
    --- ЗАГРУЗКА АВАТАРКИ ПРОФИЛЯ ---
  **/
	// @Authorization()
	// @ApiBearerAuth()
	// @ApiOperation({ summary: "Загрузить аватар" })
	// @ApiBody({ type: UploadAvatarDto })
	// @ApiResponse({
	// 	status: HttpStatus.OK,
	// 	description: "success",
	// 	type: GlobalSuccessDto
	// })
	// @ApiResponse({
	// 	status: HttpStatus.UNAUTHORIZED,
	// 	description: "unauthorized",
	// 	type: UnAuthorizedDto
	// })
	// @ApiResponse({
	// 	status: HttpStatus.NOT_FOUND,
	// 	description: "not found",
	// 	type: NotFoundDto
	// })
	// @Post("user/avatar/:user_id")
	// @UseInterceptors(FileInterceptor("file"))
	// @HttpCode(HttpStatus.OK)
	// upload(@UploadedFile() file: BufferedFile, @Param("user_id") userId: string) {
	// 	return this.userService.uploadAvatar(file, userId);
	// }

	/**
    --- ПРАВА ДОСТУПА ---
  **/
	// @Authorization()
	// @ApiBearerAuth()
	// @ApiOperation({ summary: "Права доступа" })
	// @ApiResponse({
	// 	status: HttpStatus.OK,
	// 	description: "success",
	// 	type: GlobalSuccessDto
	// })
	// @ApiResponse({
	// 	status: HttpStatus.UNAUTHORIZED,
	// 	description: "unauthorized",
	// 	type: UnAuthorizedDto
	// })
	// @ApiResponse({
	// 	status: HttpStatus.NOT_FOUND,
	// 	description: "not found",
	// 	type: NotFoundDto
	// })
	// @Get("me/permission")
	// // @UseGuards(AuthGuard)
	// @HttpCode(HttpStatus.OK)
	// getPermission(@Authorized("id") userId: string) {
	// 	return this.userService.permission(userId);
	// }

	// @Post("me/change-password")
	// @ApiOperation({ summary: "Изменение пароля" })
	// @ApiBody({ type: ChangePasswordDto })
	// @UseGuards(AuthGuard, LoadUserGuard)
	// @HttpCode(HttpStatus.OK)
	// login(@Body() dto: ChangePasswordDto, @Authorized("id") userId: string) {
	// 	return this.userService.changePassword(dto, userId);
	// }
}
