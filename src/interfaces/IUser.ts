import { ADMIN, EMPLOYEE, HR_MANAGER } from '../constants';

export type TUserRole = typeof ADMIN | typeof HR_MANAGER | typeof EMPLOYEE;
export interface IUser {
	created_at?: string;
	department: string;
	email: string;
	employed: boolean;
	full_name: string;
	location: string;
	phone_number: string;
	role: TUserRole;
	status: 'Active' | 'Inactive';
	_id: string;
}
