/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react';
import { UseFormRegister, UseFormGetValues } from 'react-hook-form';
import { Draggable } from 'react-beautiful-dnd';

import ActionModal from 'components/common/common-modal/action-modal';
import { useToggle } from 'hooks/useToggleHook';
import CommonInput from 'components/common/input/CommonInput';
import { IQuestion } from 'interfaces/ISurvey';
import { ReactComponent as RadioCircleIcon } from 'assets/images/icons/radio_circle.svg';
import { ReactComponent as DragIcon } from 'assets/images/icons/drag.svg';
import { ReactComponent as CopyIcon } from 'assets/images/icons/copy.svg';
import { ReactComponent as DeleteIcon } from 'assets/images/icons/delete.svg';

import './style.scss';

enum QuestionItems {
	QUESTION = 'question',
	POSITIVE = 'positive',
	NEGATIVE = 'negative',
}

type onEditQuestionItem = {
	question: boolean;
	positive: boolean;
	negative: boolean;
};

const deleteQuestionContent = {
	titleText: 'Are you sure you want to remove a question?',
	submitText: 'Yes',
	cancelText: 'No',
};

const QuestionItem = (props: {
	id: number;
	order: number;
	index: number;
	question: string;
	positive: string;
	negative: string;
	isEditQuestion: boolean;
	isDragEnd: boolean;
	isOnDeleteActive: boolean;
	isOnCopyActive: boolean;
	register: UseFormRegister<any>;
	errors: any;
	getValues: UseFormGetValues<any>;
	updateQuestionList: (questionItem: IQuestion) => void;
	onCopy: (index: number) => void;
	onDelete: (index: number) => void;
}) => {
	const {
		id,
		order,
		index,
		question,
		positive,
		negative,
		isEditQuestion,
		isDragEnd,
		isOnDeleteActive,
		isOnCopyActive,
		register,
		errors,
		getValues,
		updateQuestionList,
		onCopy,
		onDelete,
	} = props;
	const { isOpen, open, close } = useToggle();
	const [onEdit, setOnEdit] = useState<onEditQuestionItem>({
		question: isEditQuestion,
		positive: false,
		negative: false,
	});

	useEffect(() => {
		isDragEnd && onQuestionChange();
	}, [isDragEnd]);

	const onQuestionChange = (mode?: QuestionItems) => {
		const newQuestion = getValues([
			`questions.${id}.text`,
			`questions.${id}.positive`,
			`questions.${id}.negative`,
		]);
		const oldQuestion = { question, positive, negative };

		mode && setOnEdit({ ...onEdit, [mode]: false });
		if (JSON.stringify(oldQuestion) !== JSON.stringify(newQuestion)) {
			const updatedQuestion = Object.assign(
				{ order: +order },
				{ text: newQuestion[0], positive: newQuestion[1], negative: newQuestion[2], id }
			);
			updateQuestionList(updatedQuestion);
		}
	};

	const removeEditMode = () => {
		const updatedOnEdit: { [key: string]: boolean } = {};
		Object.keys(onEdit).forEach((key) => {
			updatedOnEdit[key] = false;
		});
		setOnEdit(updatedOnEdit as onEditQuestionItem);
	};

	return (
		<>
			<ActionModal
				isOpen={isOpen}
				className={'delete-question-modal'}
				onRequestClose={close}
				onSuccess={() => onDelete(index)}
				{...deleteQuestionContent}
			/>

			<Draggable key={order.toString()} draggableId={order.toString()} index={index}>
				{(provided: any) => (
					<div className='question-block' ref={provided.innerRef} {...provided.draggableProps}>
						<div className='question-item'>
							<div className='question-item__container'>
								<div className='question-item__info'>
									<div className='question'>
										<CommonInput
											className='checkin-input checkin-input--desc'
											name={`questions.${id}.text`}
											type='text'
											placeholder='Enter your question'
											errors={errors?.text}
											register={register}
											readOnly={!onEdit.question}
											autoFocus={onEdit.question}
											onMouseDown={() => setOnEdit({ ...onEdit, question: true })}
											onBlur={() => onQuestionChange(QuestionItems.QUESTION)}
										/>
									</div>
									<div className='positive answer'>
										<RadioCircleIcon />
										<CommonInput
											className='checkin-input checkin-input--desc'
											name={`questions.${id}.positive`}
											type='text'
											placeholder='Add positive answer'
											errors={errors?.positive}
											register={register}
											readOnly={!onEdit.positive}
											onMouseDown={() => setOnEdit({ ...onEdit, positive: true })}
											onBlur={() => onQuestionChange(QuestionItems.POSITIVE)}
										/>
									</div>
									<div className='negative answer'>
										<RadioCircleIcon />
										<CommonInput
											className='checkin-input checkin-input--desc'
											name={`questions.${id}.negative`}
											type='text'
											placeholder='Add negative answer'
											errors={errors?.negative}
											register={register}
											readOnly={!onEdit.negative}
											onMouseDown={() => setOnEdit({ ...onEdit, negative: true })}
											onBlur={() => onQuestionChange(QuestionItems.NEGATIVE)}
										/>
									</div>
								</div>

								<span className='drag-icon' {...provided.dragHandleProps}>
									<DragIcon />
								</span>
							</div>

							{Object.values(onEdit).some((value) => value) && (
								<div className='actions'>
									{isOnCopyActive && (
										<div
											className='action-icon'
											onMouseDown={(e) => e.preventDefault()}
											onClick={() => {
												onCopy(index);
												removeEditMode();
											}}>
											<CopyIcon />
											<span className='action-tooltip'>Copy</span>
										</div>
									)}
									{isOnDeleteActive && (
										<div
											className='action-icon'
											onMouseDown={(e) => e.preventDefault()}
											onClick={() => {
												open();
												removeEditMode();
											}}>
											<DeleteIcon />
											<span className='action-tooltip'>Delete</span>
										</div>
									)}
								</div>
							)}
						</div>
					</div>
				)}
			</Draggable>
		</>
	);
};

export default QuestionItem;
