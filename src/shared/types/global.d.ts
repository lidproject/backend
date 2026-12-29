export {};

declare global {
	type SuccessResponse = {
		success: boolean;
	};

	type NullableFields<T> = {
		[P in keyof T]: T[P] | null;
	};

	namespace Express {
		interface Request {
			user?: { id: string, email: string };
			cookies: { refresh_token?: string };
		}
	}
}
