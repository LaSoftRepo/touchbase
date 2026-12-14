const BASE_URL = process.env.REACT_APP_API_URL;

export const API_URL = `${BASE_URL}/api/v1`;

export const API = {
	BASE: API_URL,
	AUTH: `${API_URL}/auth`,
	LOGOUT: `${API_URL}/logout`,
	USERS: `${API_URL}/users`,
	SURVEYS: `${API_URL}/surveys`,
	PODIO: `${API_URL}/podio_employees_import`,
};
