import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import { useToggle } from 'hooks/useToggleHook';
import CommonHeader from 'components/common/common-header/CommonHeader';
import ActionModal from 'components/common/common-modal/action-modal/ActionModal';
import CommonStepper from 'components/common/common-stepper';
import QuestionsStep from './step-questions';
import EmployeesStep from './step-employees/EmployeesStep';
import CommonModal from 'components/common/common-modal';
import CommonLoader from 'components/common/common-loader';
import {
	useSetSurveySecondStepMutation,
	useGetSurveySecondStepQuery,
} from 'services/common/surveysApi';

import { ReactComponent as LeftArrowIcon } from 'assets/images/icons/left-arrow.svg';

import './style.scss';

const steps = ['Create survey', 'Send to employees'];

const leaveConfirmContent = {
	titleText: 'Unsaved changes',
	subTitleText: 'You have unsaved content. Do you want to save or discard it?',
	submitText: 'Discard',
	cancelText: 'save as draft',
};

const CreateSurvey = () => {
	const navigate = useNavigate();
	const [activeStep, setActiveStep] = useState(0);
	const [surveyId, setSurveyId] = useState<string>();
	const [isSurveyChanged, setIsSurveyChanged] = useState<boolean>(false);
	const [checkedEmployeesIds, setCheckedEmployeesIds] = useState<string[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [isUpdateSecondStep, setIsUpdateSecondStep] = useState<boolean>(false);
	const { isOpen, open, close } = useToggle();
	const firstStepFormRef = useRef<HTMLInputElement>(null);
	const [saveSecondStep] = useSetSurveySecondStepMutation();
	const { data: secondStepEmployeesIds, isLoading: isSecondStepLoading } =
		useGetSurveySecondStepQuery(surveyId, { skip: activeStep === 0 || !surveyId });

	useEffect(() => {
		const beforeUnloadCallback = (event: BeforeUnloadEvent) => {
			event.preventDefault();
			event.returnValue = leaveConfirmContent.titleText;
			return event;
		};

		if (isSurveyChanged) {
			window.addEventListener('beforeunload', beforeUnloadCallback, { capture: true });
		} else {
			window.removeEventListener('beforeunload', beforeUnloadCallback, { capture: true });
		}

		return () => {
			window.removeEventListener('beforeunload', beforeUnloadCallback, { capture: true });
		};
	}, [isSurveyChanged]);

	useEffect(() => {
		isUpdateSecondStep &&
			secondStepEmployeesIds &&
			setCheckedEmployeesIds(secondStepEmployeesIds.selected_user_ids);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [secondStepEmployeesIds]);

	const closeCreateSurvey = () => {
		if (isSurveyChanged) {
			open();
		} else {
			navigate('admin/surveys');
		}
	};

	const handleSaveAsDraft = () => {
		if (activeStep === 0) {
			// @ts-ignore:
			firstStepFormRef.current.submitForm({ isSaveDraft: true });
		}
		if (activeStep === 1) {
			handleSaveSecondStep(false);
		}
	};

	const handleSaveSecondStep = async (isHadleBack: boolean) => {
		if (surveyId) {
			setIsLoading(true);
			const response = await saveSecondStep({ user_ids: checkedEmployeesIds, survey_id: surveyId });

			if (!('error' in response)) {
				setIsUpdateSecondStep(true);
				if (!isHadleBack) {
					navigate('admin/surveys');
				} else {
					setActiveStep(activeStep - 1);
				}
			} else {
				setIsLoading(false);
			}
		}
	};

	const _getActiveStepComponent = (index: number) => {
		switch (index) {
			case 0:
				return (
					<QuestionsStep
						firstStepFormRef={firstStepFormRef}
						surveyId={surveyId}
						setSurveyId={setSurveyId}
						setIsSurveyChanged={setIsSurveyChanged}
						handleNext={() => setActiveStep(activeStep + 1)}
						setIsLoading={setIsLoading}
					/>
				);
			case 1:
				return (
					<EmployeesStep
						checkedEmployeesIds={checkedEmployeesIds}
						setCheckedEmployeesIds={setCheckedEmployeesIds}
						saveEmployees={handleSaveSecondStep}
						setIsLoading={setIsLoading}
						isUpdateSecondStep={isUpdateSecondStep}
					/>
				);
			default:
				return null;
		}
	};

	return (
		<>
			<ActionModal
				isOpen={isOpen}
				onRequestCloseWithAction={() => {
					handleSaveAsDraft();
					close();
				}}
				className={'unsaved-changes-modal'}
				onRequestClose={close}
				onSuccess={() => navigate('admin/surveys')}
				{...leaveConfirmContent}
			/>
			<CommonModal isOpen={isLoading || isSecondStepLoading} isLoader>
				<CommonLoader text={'Processing..'} mode={'primary'} />
			</CommonModal>
			<CommonHeader onClose={closeCreateSurvey} isTabs={false} />
			<div className='common-page-container create-survey'>
				<div className='create-survey-container'>
					<div className='create-survey-nav'>
						<button
							className='btn icon-left btn-back'
							onClick={() => (activeStep === 0 ? closeCreateSurvey() : handleSaveSecondStep(true))}>
							<LeftArrowIcon />
							Back
						</button>
						<div className='stepper-container'>
							<CommonStepper activeStep={activeStep} steps={steps} alternativeLabel />
						</div>
					</div>

					{_getActiveStepComponent(activeStep)}
				</div>
			</div>
		</>
	);
};

export default CreateSurvey;
