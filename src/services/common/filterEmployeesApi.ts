import { createApi } from '@reduxjs/toolkit/dist/query/react';
import { API } from 'constants/api';
import { IEmployeeFilter } from 'interfaces/IEmployeeFilter';
import { IFEmployee } from 'interfaces/IFilters';
import { baseQueryWithReauth } from 'services/config';

export const filterEmployeesApi = createApi({
	reducerPath: 'filterEmployeesApi',
	baseQuery: baseQueryWithReauth,
	tagTypes: ['FiltersEmployees'],
	endpoints: (build) => ({
		getEmployeeFilter: build.query<IEmployeeFilter<IFEmployee>, void>({
			query: () => ({
				url: `${API.USERS}/filters`,
				method: 'GET',
			}),
		}),
	}),
});

export const { useGetEmployeeFilterQuery } = filterEmployeesApi;
