import * as yup from 'yup';

export const signInSchema = yup
	.object({
		email: yup.string().email().required(),
		password: yup.string().required(),
	})
	.required();

export const recoveryPasswordSchema = yup
	.object({
		email: yup.string().email().required(),
	})
	.required();

export const LOWERCASE_LETER_REGEX = /(?=.*[a-z])/;
export const UPPERCASE_LETER_REGEX = /(?=.*[A-Z])/;
export const SPECIAL_SYMBOLS_REGEX = /(?=.*[!@#$%^&*_+=-])/;

const PASSWORD_SCHEMA = yup
	.string()
	.matches(LOWERCASE_LETER_REGEX, 'Password must contain at least one lowercase letter')
	.matches(UPPERCASE_LETER_REGEX, 'Password must contain at least one uppercase letter')
	.matches(SPECIAL_SYMBOLS_REGEX, 'Password must contain at least one special characters')
	.min(8, 'Password must be at least 8 characters')
	.max(24, 'No longer than 24 characters')
	.matches(/^\S*$/, 'Whitespace is not allowed')
	.required('Passwod is required field');

export const setPasswordSchema = yup
	.object({
		password: PASSWORD_SCHEMA,
		confirm_password: PASSWORD_SCHEMA.oneOf([yup.ref('password')], 'Passwords does not match'),
	})
	.required();
