export const REQUIRED_ERROR = 'This field is required';

export const getMaxErrorMsg = (fieldName: string, limit: number): string =>
	`${fieldName} must be at most ${limit} characters`;
