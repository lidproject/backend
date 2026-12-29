import { applyDecorators, UseGuards } from "@nestjs/common";
import { CompanyGuard, LoadUserGuard, ScopeGuard } from "../guard";
import { AuthGuard } from "@modules/auth/guard";

export const CompanyAccess = () =>
	applyDecorators(UseGuards(AuthGuard, LoadUserGuard, CompanyGuard, ScopeGuard));
