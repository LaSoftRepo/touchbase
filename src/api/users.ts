import HTTP from './config';
import { API } from 'constants/api';
import { _handleFailedResponse } from 'hooks/api-responses';

export const setPasswordInactiveUser = ({
	userId,
	password,
}: {
	userId: string;
	password: string;
}) => {
	return HTTP.post(`${API.USERS}/${userId}/set_password`, { password })
		.then(({ data }) => data)
		.catch(({ response }) => _handleFailedResponse(response.data.errors));
};
