import { getMaxErrorMsg, REQUIRED_ERROR } from 'constants/errors';
import * as yup from 'yup';

export const SurveySchema = yup.object({
	name: yup.string().trim().max(30, getMaxErrorMsg('Survey Name', 30)).required(REQUIRED_ERROR),
	description: yup
		.string()
		.trim()
		.max(30, getMaxErrorMsg('Survey Description', 70))
		.required(REQUIRED_ERROR),
	questions: yup.array().of(
		yup.object().shape({
			text: yup.string().trim().max(70, getMaxErrorMsg('Question', 70)).required(REQUIRED_ERROR),
			positive: yup
				.string()
				.trim()
				.max(20, getMaxErrorMsg('This field', 20))
				.required(REQUIRED_ERROR),
			negative: yup
				.string()
				.trim()
				.max(20, getMaxErrorMsg('This field', 20))
				.required(REQUIRED_ERROR),
		})
	),
});

export const QUESTIONS_MAX_COUNT = 5;
export const QUESTIONS_MIN_COUNT = 1;
