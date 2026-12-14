export const SET_PASSWORD_ROUTE = 'set-password';
export const IMPORT_TO_PODIO = 'import-podio';
export const AUTH_MODE = 'auth';
export const APP_MODE = 'app';

export const USER_ACTIVE = 'Active';
export const USER_INACTIVE = 'Inactive';

export const ADMIN = 'Admin';
export const HR_MANAGER = 'HR Manager';
export const EMPLOYEE = 'Employee';

export const ROLE_OPTIONS = [ADMIN, HR_MANAGER, EMPLOYEE];

export const STATUSES = (value: string) => {
	switch (value) {
		case 'In progress':
			return 'progress';
		case 'Completed':
			return 'completed';
		case 'Draft':
			return 'draft';
		case 'Archived':
			return 'archived';
		default:
			return 'progress';
	}
};
