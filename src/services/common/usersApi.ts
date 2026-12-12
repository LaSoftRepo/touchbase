import { createApi } from '@reduxjs/toolkit/dist/query/react';
import { API } from 'constants/api';
import { baseQueryWithReauth } from 'services/config';
import { IUser } from 'interfaces/IUser';
import { IResponseItems } from 'interfaces/IResponse';

export const usersApi = createApi({
	reducerPath: 'usersApi',
	tagTypes: ['Users'],
	baseQuery: baseQueryWithReauth,
	endpoints: (build) => ({
		getUserNames: build.query<{ items: string[] }, object | undefined>({
			query: (params) => ({
				url: 'user_names',
				method: 'GET',
				params,
			}),
		}),
		getUsers: build.query<IResponseItems<IUser>, object | undefined>({
			query: (filter: object) => {
				return {
					url: API.USERS,
					method: 'GET',
					params: {
						...filter,
					},
				};
			},
			providesTags: (result) =>
				result
					? [
							...result.items.map(({ _id }) => ({ type: 'Users', _id } as const)),
							{ type: 'Users', id: 'LIST' },
					  ]
					: [{ type: 'Users', id: 'LIST' }],
		}),
		setRole: build.mutation<void, { user_id: string; role: string }>({
			query: ({ user_id, role }) => ({
				url: `${API.USERS}/${user_id}/set_role`,
				method: 'POST',
				body: {
					role,
				},
			}),
			invalidatesTags: (result, error, arg) => [{ type: 'Users', _id: arg.user_id }],
		}),
		podioImport: build.mutation<void, any>({
			query: () => {
				return {
					url: `${API.PODIO}`,
					method: 'POST',
				};
			},
		}),
	}),
});

export const {
	useGetUserNamesQuery,
	useGetUsersQuery,
	useSetRoleMutation,
	usePodioImportMutation,
} = usersApi;
