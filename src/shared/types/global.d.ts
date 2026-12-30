import { UserPrivate } from "@modules/user/types/user.type";

export {};

declare global {
	type SuccessResponse = {
		success: boolean;
	};

	type NullableFields<T> = {
		[P in keyof T]: T[P] | null;
	};

	namespace Express {
		interface User extends UserPrivate {}
		interface Account {
			id: string;
			email: string;
		}
		interface Cookies {
			refresh_token?: string;
		}
		interface Request {
			account?: Account;
			user?: User;
			cookies: Cookies;
		}
	}
}
