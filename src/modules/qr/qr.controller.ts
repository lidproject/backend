// import { Body, Controller, Get, HttpStatus, Req, Res, UseGuards } from "@nestjs/common";
// import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";
// import { Response } from "express";
// import { CompanyGuard } from "@/access/guard/company.guard";
// import { AuthGuard } from "@/auth/guard/auth.guard";
// import { UnAuthorizedDto } from "@/shared/dto/errors.dto";
// import { LoadUserGuard } from "@/user/guard/user.guard";
// import { QrService } from "./qr.service";
//
// @Controller("qr")
// export class QrController {
// 	constructor(private readonly qrService: QrService) {}
//
// 	@ApiBearerAuth()
// 	@ApiOperation({
// 		summary: "Скачать qr"
// 	})
// 	@ApiParam({
// 		name: "filename",
// 		example: "filename",
// 		description: "Название файла"
// 	})
// 	@ApiResponse({
// 		status: HttpStatus.UNAUTHORIZED,
// 		description: "unauthorized",
// 		type: UnAuthorizedDto
// 	})
// 	@ApiResponse({
// 		status: HttpStatus.NOT_FOUND,
// 		description: "not found"
// 	})
// 	@Get("widget/download")
// 	@UseGuards(AuthGuard, LoadUserGuard, CompanyGuard)
// 	download(@Req() req, @Res() res: Response) {
// 		const companyId = req.user.companyId;
// 		return this.qrService.download(companyId, res);
// 	}
// }
