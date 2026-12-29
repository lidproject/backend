// import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
// import { ApiExcludeEndpoint } from "@nestjs/swagger/dist/decorators";
// import { RoleDto } from "./dto/role.dto";
// import { RoleService } from "./role.service";
//
// @Controller("role")
// export class RoleController {
// 	constructor(private readonly roleService: RoleService) {}
//
// 	@ApiExcludeEndpoint(true)
// 	@Post()
// 	@HttpCode(HttpStatus.CREATED)
// 	create(@Body() dto: RoleDto) {
// 		return this.roleService.createPermission(dto);
// 	}
// }
