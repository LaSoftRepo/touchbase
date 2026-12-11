import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from 'services/config';
import { IUser } from 'interfaces/IUser';

export const profileApi = createApi({
	reducerPath: 'profileApi',
	baseQuery: baseQueryWithReauth,
	endpoints: (build) => ({
		getProfile: build.query<IUser, void>({
			query: () => ({
				url: '/my_profile',
				method: 'GET',
			}),
		}),
	}),
});

export const { useGetProfileQuery } = profileApi;
