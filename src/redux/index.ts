import { configureStore } from '@reduxjs/toolkit';
import { profileApi } from 'services/common/profileApi';
import { usersApi } from 'services/common/usersApi';
import { surveysApi } from 'services/common/surveysApi';
import { inviteEmployeesApi } from 'services/common/inviteEmployeesApi';
import { filterEmployeesApi } from 'services/common/filterEmployeesApi';

export const store = configureStore({
	reducer: {
		[profileApi.reducerPath]: profileApi.reducer,
		[usersApi.reducerPath]: usersApi.reducer,
		[surveysApi.reducerPath]: surveysApi.reducer,
		[inviteEmployeesApi.reducerPath]: inviteEmployeesApi.reducer,
		[filterEmployeesApi.reducerPath]: filterEmployeesApi.reducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(
			profileApi.middleware,
			usersApi.middleware,
			surveysApi.middleware,
			inviteEmployeesApi.middleware,
			filterEmployeesApi.middleware
		),
});
