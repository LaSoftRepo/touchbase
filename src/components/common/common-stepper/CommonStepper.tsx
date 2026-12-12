import { Step, StepLabel, Stepper } from '@mui/material';

import './style.scss';

type CommonStepperProps = {
	activeStep: number;
	steps: string[];
	alternativeLabel?: boolean;
};

const CommonStepper = (props: CommonStepperProps) => {
	const { activeStep, steps, alternativeLabel } = props;

	return (
		<Stepper className='common-stepper' activeStep={activeStep} alternativeLabel={alternativeLabel}>
			{steps.map((label: string) => (
				<Step key={label}>
					<StepLabel>{label}</StepLabel>
				</Step>
			))}
		</Stepper>
	);
};

export default CommonStepper;
