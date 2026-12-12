import { createApi } from '@reduxjs/toolkit/dist/query/react';
import { API } from 'constants/api';
import { baseQueryWithReauth } from 'services/config';
import { ISurvey, IQuestion, SurveyData, SurveyHelp } from 'interfaces/ISurvey';
import { IResponseItems } from 'interfaces/IResponse';

export const surveysApi = createApi({
	reducerPath: 'surveysApi',
	tagTypes: ['Surveys', 'Questions', 'SurveyFirstStep', 'SurveySecondStep', 'SurveyHelpResponse'],
	baseQuery: baseQueryWithReauth,
	endpoints: (build) => ({
		getSurveys: build.query<IResponseItems<ISurvey>, string | undefined>({
			query: (status: string | undefined) => ({
				url: API.SURVEYS,
				method: 'GET',
				params: {
					status,
				},
			}),
			providesTags: (result) =>
				result
					? [
							...result.items.map(({ _id }) => ({ type: 'Surveys', _id } as const)),
							{ type: 'Surveys', id: 'LIST' },
					  ]
					: [{ type: 'Surveys', id: 'LIST' }],
		}),
		getPreparedQuestions: build.query<{ questions: IQuestion[] }, void | null>({
			query: () => ({
				url: `${API.SURVEYS}/prepared_questions`,
				method: 'GET',
			}),
			transformResponse: (response: { questions: IQuestion[] }) => {
				return {
					questions: response.questions.map((item: IQuestion) => ({ ...item, id: item.order - 1 })),
				};
			},
		}),
		setSurveyFirstStep: build.mutation<{ _id: string }, SurveyData>({
			query: (data) => {
				const modifiedData = {
					...data,
					questions: data.questions.map(({ id, ...rest }) => rest),
				};

				return {
					url: API.SURVEYS,
					method: 'POST',
					body: modifiedData,
				};
			},
		}),
		getSurveyFirstStep: build.query<SurveyData, string | undefined>({
			query: (survey_id: string) => ({
				url: `${API.SURVEYS}/${survey_id}/first_step`,
				method: 'GET',
			}),
			transformResponse: (response: SurveyData) => {
				return {
					...response,
					questions: response.questions.map((item: IQuestion) => ({ ...item, id: item.order - 1 })),
				};
			},
			providesTags: (result) =>
				result
					? [
							...result.questions.map(
								({ order }) => ({ type: 'SurveyFirstStep', id: order } as const)
							),
							{ type: 'SurveyFirstStep', id: 'LIST' },
					  ]
					: [{ type: 'SurveyFirstStep', id: 'LIST' }],
		}),
		updateSurveyFirstStep: build.mutation<
			{ _id: string },
			{ data: SurveyData; survey_id?: string }
		>({
			query: ({ data, survey_id }) => {
				const modifiedData = {
					...data,
					questions: data.questions.map(({ id, ...rest }) => rest),
				};

				return {
					url: `${API.SURVEYS}/${survey_id}/first_step`,
					method: 'PUT',
					body: modifiedData,
				};
			},
			invalidatesTags: [
				{
					type: 'SurveyFirstStep',
					id: 'LIST',
				},
			],
		}),
		setSurveySecondStep: build.mutation<void, { user_ids: string[]; survey_id: string }>({
			query: ({ user_ids, survey_id }) => ({
				url: `${API.SURVEYS}/${survey_id}/second_step`,
				method: 'POST',
				body: {
					user_ids,
				},
			}),
		}),
		getSurveySecondStep: build.query<{ selected_user_ids: string[] }, string | undefined>({
			query: (survey_id: string) => ({
				url: `${API.SURVEYS}/${survey_id}/second_step`,
				method: 'GET',
			}),
			providesTags: (result) =>
				result
					? [
							...result.selected_user_ids.map((id) => ({ type: 'SurveySecondStep', id } as const)),
							{ type: 'SurveySecondStep', id: 'LIST' },
					  ]
					: [{ type: 'SurveySecondStep', id: 'LIST' }],
		}),
		getSurveyHelpResponse: build.query<IResponseItems<SurveyHelp>, string | undefined>({
			query: () => ({
				url: `${API.SURVEYS}/unfavorable_responses`,
				method: 'GET',
			}),
			transformResponse: (response: any) => {
				return {
					...response,
				};
			},
			providesTags: (result) =>
				result
					? [{ type: 'SurveyHelpResponse', id: 'LIST' }]
					: [{ type: 'SurveyHelpResponse', id: 'LIST' }],
		}),
	}),
});

export const {
	useGetSurveysQuery,
	useGetPreparedQuestionsQuery,
	useSetSurveyFirstStepMutation,
	useGetSurveyFirstStepQuery,
	useUpdateSurveyFirstStepMutation,
	useSetSurveySecondStepMutation,
	useGetSurveySecondStepQuery,
	useGetSurveyHelpResponseQuery,
} = surveysApi;
