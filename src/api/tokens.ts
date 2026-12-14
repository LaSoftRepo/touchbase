import HTTP from './config';
import { API } from 'constants/api';
import { login, logout } from 'hooks/authProvider';
import { ITokens } from 'interfaces/IAuth';

export const refreshTokens = () => {
	return HTTP.post<ITokens>('/token/refresh')
		.then((res) => {
			login(res.data);
			return Promise.resolve(res.status);
		})
		.catch(({ response }) => {
			logout();
			return Promise.reject(response.status);
		});
};

const _clearAccessToken = () => {
	return HTTP.post(`${API.LOGOUT}/access`);
};
const _clearRefreshToken = () => {
	return HTTP.post(`${API.LOGOUT}/refresh`);
};

export const logoutTokens = () => {
	return Promise.all([_clearAccessToken(), _clearRefreshToken()])
		.then((res) => res)
		.catch((err) => err);
};
