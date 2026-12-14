/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, SetStateAction, Dispatch, useImperativeHandle } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { DragDropContext, Droppable, DropResult } from 'react-beautiful-dnd';

import CommonInput from 'components/common/input/CommonInput';
import QuestionItem from './question-item/QuestionItem';
import { QUESTIONS_MIN_COUNT, QUESTIONS_MAX_COUNT, SurveySchema } from 'schemas/SurveySchemas';
import { IQuestion, SurveyData } from 'interfaces/ISurvey';
import {
	useGetPreparedQuestionsQuery,
	useSetSurveyFirstStepMutation,
	useGetSurveyFirstStepQuery,
	useUpdateSurveyFirstStepMutation,
} from 'services/common/surveysApi';

import './style.scss';

enum TitleItems {
	NAME = 'name',
	DESCRIPTION = 'description',
}

type SurveyTitle = {
	name: string;
	description: string;
};

type onEditQuestion = {
	name?: boolean;
	description?: boolean;
	questionOrder?: number;
};

type QuestionsStepProps = {
	firstStepFormRef: any;
	surveyId?: string;
	setSurveyId: (id: string) => void;
	handleNext: () => void;
	setIsSurveyChanged: Dispatch<SetStateAction<boolean>>;
	setIsLoading: (isLoading: boolean) => void;
};

const QuestionsStep = ({
	firstStepFormRef,
	surveyId,
	setSurveyId,
	handleNext,
	setIsSurveyChanged,
	setIsLoading,
}: QuestionsStepProps) => {
	const navigate = useNavigate();
	const defaultSurveyTitle = { name: 'Survey name', description: 'Description' };
	const [surveyTitle, setSurveyTitle] = useState<SurveyTitle>(defaultSurveyTitle);
	const [onEdit, setOnEdit] = useState<onEditQuestion>({
		name: false,
		description: false,
	});
	const [isDragEnd, setIsDragEnd] = useState<boolean>(false);
	const [questionList, setQuestionList] = useState<IQuestion[]>([]);

	const {
		register,
		getValues,
		setValue,
		handleSubmit,
		formState: { errors },
	} = useForm<SurveyData>({
		mode: 'all',
		defaultValues: {
			name: surveyTitle.name,
			description: surveyTitle.description,
		},
		resolver: yupResolver(SurveySchema),
	});
	const { data: preparedQuestions, isLoading } = useGetPreparedQuestionsQuery();
	const { data: firstStepQuestions, isLoading: isFirstStepLoading } = useGetSurveyFirstStepQuery(
		surveyId,
		{ skip: !surveyId }
	);
	const [createSurvey, { data: firstStepData }] =
		useSetSurveyFirstStepMutation();
	const [updateSurvey, { isLoading: isUpdateLoading }] = useUpdateSurveyFirstStepMutation();

	useEffect(() => {
		if (!questionList.length && preparedQuestions && !surveyId) {
			setQuestionList(preparedQuestions.questions);
			setValue('questions', preparedQuestions.questions);
		}
	}, [preparedQuestions]);

	useEffect(() => {
		setIsLoading(isLoading || isFirstStepLoading  || isUpdateLoading);
	}, [isLoading, isFirstStepLoading, isUpdateLoading]);

	useEffect(() => {
		if (!questionList.length && firstStepQuestions) {
			const { name, description, questions } = firstStepQuestions;

			setSurveyTitle({ name, description });
			setQuestionList(questions);
			setValue('name', name);
			setValue('description', description);
			setValue('questions', questions);
		}
	}, [firstStepQuestions]);

	useEffect(() => {
		if (firstStepData && !surveyId) {
			setSurveyId(firstStepData._id);
		}
	}, [firstStepData]);

	useEffect(() => {
		if (
			JSON.stringify(defaultSurveyTitle) === JSON.stringify(surveyTitle) &&
			JSON.stringify(preparedQuestions?.questions) === JSON.stringify(questionList)
		) {
			setIsSurveyChanged(false);
		} else {
			setIsSurveyChanged(true);
		}
	}, [surveyTitle, questionList]);

	useEffect(() => {
		setValue('questions', questionList);
	}, [questionList])

	// Action for question

	const reorderQuestionList = (questions: IQuestion[]) => {
		const updatedList = questions.map((item, i) => ({ ...item, order: i + 1 }));
		setQuestionList(updatedList);
	};

	const handleDragEnd = (result: DropResult) => {
		const updatedOnEdit: { [key: string]: boolean } = {};
		Object.keys(onEdit).forEach((key) => {
			updatedOnEdit[key] = false;
		});
		setOnEdit(updatedOnEdit);

		if (result.destination) {
			const items = Array.from(questionList);
			const [reorderedItem] = items.splice(result.source.index, 1);
			items.splice(result.destination?.index, 0, reorderedItem);
			reorderQuestionList(items);
			setIsDragEnd(false);
		}
	};

	const handleDragStart = () => {
		setIsDragEnd(true);
	};

	const updateQuestionList = (question: IQuestion) => {
		const updatedQuestions = questionList.map((item: IQuestion) => {
			if (item.order === question.order) {
				return question;
			} else {
				return item;
			}
		});

		setQuestionList(updatedQuestions);
	};

	const updateSurveyTitle = (mode: TitleItems) => {
		setOnEdit({ ...onEdit, [mode]: false });
		setSurveyTitle({ ...surveyTitle, ...getValues(['name', 'description']) });
	};

	const createQuetiosID = (items: IQuestion[]) => {
		const maxId = items.reduce((max, obj) => {
			return obj.id > max ? obj.id : max;
		}, 0);

		return maxId + 1;
	};

	const handleCreateQuestion = () => {
		const id = createQuetiosID(questionList);
		const newQuestion: IQuestion = {
			id: id,
			order: questionList.length + 1,
			text: '',
			positive: '',
			negative: '',
		};

		setOnEdit({ ...onEdit, questionOrder: newQuestion.order });
		reorderQuestionList([...questionList, newQuestion]);
	};

	const handleCopyQuestion = (index: number) => {
		const items = Array.from(questionList);
		const [copiedItem] = items.slice(index, index + 1);
		const id = createQuetiosID(items);

		items.splice(index + 1, 0, { ...copiedItem, id });
		reorderQuestionList(items);
	};

	const handleDeleteQuestion = (index: number) => {
		const items = Array.from(questionList);
		items.splice(index, 1);
		reorderQuestionList(items);
	};

	const handleSubmitQuestions = async ({
		data,
		isSaveDraft,
	}: {
		data: SurveyData;
		isSaveDraft?: boolean;
	}) => {
		const response = surveyId
			? await updateSurvey({ data, survey_id: surveyId })
			: await createSurvey(data);

		if (!('error' in response)) {
			if (!isSaveDraft) {
				handleNext();
			} else {
				navigate('admin/surveys');
			}
		}
	};

	useImperativeHandle(firstStepFormRef, () => ({
		submitForm({ isSaveDraft }: { isSaveDraft?: boolean }) {
			handleSubmit((data: SurveyData) => {
				handleSubmitQuestions({ data, isSaveDraft });
			})();
		},
	}));

	return (
		<>
			{questionList.length ? (
				<form
					className='questions-step'
					onSubmit={handleSubmit((data) => handleSubmitQuestions({ data }))}>
					<div className='survey-title'>
						<CommonInput
							className='checkin-input checkin-input--name'
							name='name'
							type='text'
							placeholder='Survey name'
							errors={errors?.name}
							register={register}
							readOnly={!onEdit.name}
							onMouseDown={() => setOnEdit({ ...onEdit, name: true })}
							onBlur={() => updateSurveyTitle(TitleItems.NAME)}
						/>
						<CommonInput
							className='checkin-input checkin-input--desc'
							name='description'
							type='text'
							placeholder='Description'
							errors={errors?.description}
							register={register}
							readOnly={!onEdit.description}
							onMouseDown={() => setOnEdit({ ...onEdit, description: true })}
							onBlur={() => updateSurveyTitle(TitleItems.DESCRIPTION)}
						/>
					</div>

					<DragDropContext onDragEnd={handleDragEnd} onDragStart={handleDragStart}>
						<Droppable droppableId='question-list'>
							{(provided) => (
								<div className='question-list' {...provided.droppableProps} ref={provided.innerRef}>
									{questionList.map((item: IQuestion, index: number) => (
										<React.Fragment key={item.id}>
											<QuestionItem
												id={item.id}
												order={item.order}
												index={index}
												question={item.text}
												positive={item.positive}
												negative={item.negative}
												isEditQuestion={item.order === onEdit.questionOrder}
												errors={errors?.questions && errors?.questions[item.id]}
												isDragEnd={isDragEnd}
												getValues={getValues}
												register={register}
												isOnDeleteActive={questionList.length > QUESTIONS_MIN_COUNT}
												isOnCopyActive={questionList.length < QUESTIONS_MAX_COUNT}
												updateQuestionList={updateQuestionList}
												onCopy={handleCopyQuestion}
												onDelete={handleDeleteQuestion}
											/>
										</React.Fragment>
									))}
									{provided.placeholder}
								</div>
							)}
						</Droppable>
					</DragDropContext>

					<div className='survey-controls'>
						<button
							className='btn'
							onClick={(e) => {
								e.preventDefault();
								handleCreateQuestion();
							}}
							disabled={questionList.length >= QUESTIONS_MAX_COUNT}>
							add question
						</button>
						<button
							className='btn secondary'
							onClick={(e) => {
								e.preventDefault();
								firstStepFormRef.current.submitForm({ isSaveDraft: true });
							}}>
							save as draft
						</button>
						<button className='btn primary' type='submit'>
							next step
						</button>
					</div>
				</form>
			) : null}
		</>
	);
};

export default QuestionsStep;
