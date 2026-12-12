import HTTP from './config';
import { API } from 'constants/api';
import { _handleFailedResponse } from 'hooks/api-responses';
import { IResetPassword, ISignIn, ITokens } from 'interfaces/IAuth';

export const signIn = (data: ISignIn) => {
	return HTTP.post<ITokens>(`${API.AUTH}/sign_in`, data)
		.then(({ data }) => data)
		.catch(({ response }) => _handleFailedResponse(response.data.errors));
};

export const passwordRecovery = (email: string) => {
	return HTTP.post(`${API.AUTH}/password_recovery`, { email })
		.then(({ data }) => data)
		.catch(({ response }) => _handleFailedResponse(response.data.errors));
};

export const resetPassword = (data: IResetPassword) => {
	return HTTP.post(`${API.AUTH}/reset_password`, data)
		.then(({ data }) => data)
		.catch(({ response }) => _handleFailedResponse(response.data.errors));
};
