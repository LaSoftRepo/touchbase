import qs from 'qs';
import {
	BaseQueryFn,
	FetchArgs,
	fetchBaseQuery,
	FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import { refreshTokens } from 'api/tokens';
import { API } from 'constants/api';
import { _handleFailedResponse } from 'hooks/api-responses';
import { getSession, Session } from 'hooks/authProvider';

const baseQuery = fetchBaseQuery({
	baseUrl: API.BASE,
	prepareHeaders: async (headers) => {
		const session: Session | null = await getSession();

		if (session) {
			headers.set('Authorization', `Bearer ${session.access_token}`);
		}

		return headers;
	},
	paramsSerializer: (params) => {
		return qs.stringify(params, { arrayFormat: 'repeat' });
	},
});

export const baseQueryWithReauth: BaseQueryFn<
	string | FetchArgs,
	unknown,
	FetchBaseQueryError
> = async (args, api, extraOptions) => {
	let result = await baseQuery(args, api, extraOptions);

	if (result.error) {
		if (result.error.status === 401) {
			// try to get a new token

			const refreshStatus = await refreshTokens();

			if (refreshStatus === 200) {
				// retry the initial query

				result = await baseQuery(args, api, extraOptions);
			}
		} else {
			_handleFailedResponse(result.error.data);
		}
	}

	return result;
};
