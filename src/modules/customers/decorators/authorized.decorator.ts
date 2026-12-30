// import { createParamDecorator, type ExecutionContext } from "@nestjs/common";
// import { CustomerAccount } from "@prisma/client";
// import type { Request } from "express";
// import { ICustomer } from "../types/customer.type";
//
// interface RequestWithUser extends Request {
// 	user: ICustomer;
// }
//
// export const AuthorizedCustomer = createParamDecorator(
// 	(data: keyof CustomerAccount, ctx: ExecutionContext) => {
// 		const req = ctx.switchToHttp().getRequest<RequestWithUser>();
// 		const user = req.user;
//
// 		return data ? user[data] : user;
// 	}
// );
