import { createApi } from '@reduxjs/toolkit/dist/query/react';
import { API } from 'constants/api';
import { IEmployees } from 'interfaces/IEmployees';
import { IResponseItems } from 'interfaces/IResponse';
import { baseQueryWithReauth } from 'services/config';

export const inviteEmployeesApi = createApi({
	reducerPath: 'inviteEmployeesApi',
	baseQuery: baseQueryWithReauth,
	endpoints: (build) => ({
		getEmployees: build.query<IResponseItems<IEmployees>, void>({
			query: () => ({
				url: `${API.USERS}/unverified`,
				method: 'GET',
			}),
		}),
		inviteEmpoyees: build.mutation<void, string[]>({
			query: (user_ids) => ({
				url: `${API.USERS}/invite`,
				method: 'POST',
				body: {
					user_ids,
				},
			}),
		}),
	}),
});

export const { useGetEmployeesQuery, useInviteEmpoyeesMutation } = inviteEmployeesApi;
