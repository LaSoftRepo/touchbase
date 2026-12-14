export interface ITokens {
	access_token: string;
	refresh_token: string;
}
export interface ISignIn {
	email: string;
	password: string;
}

export interface INewPassword {
	password: string;
	confirm_password: string;
}
export interface IResetPassword {
	token: string;
	password: string;
}
