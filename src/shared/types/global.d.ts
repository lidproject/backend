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
		interface User {
			id: string;
			email: string;
		}
		interface Cookies {
			refresh_token?: string;
		}
		interface Request {
			user?: User;
			profile: UserPrivate;
			cookies: Cookies;
		}
	}
}
