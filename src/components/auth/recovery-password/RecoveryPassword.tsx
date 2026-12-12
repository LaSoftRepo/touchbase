import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

import { yupResolver } from '@hookform/resolvers/yup';
import { SubmitHandler, useForm } from 'react-hook-form';
import { recoveryPasswordSchema } from 'schemas/AuthSchemas';
import { passwordRecovery } from 'api/auth';

import CommonInput from 'components/common/input/CommonInput';

const RecoveryPassword = () => {
	const [onceSend, setOnceSend] = useState(false);
	const [blockSend, setBlockSend] = useState(false);
	const [delaySeconds, setDelaySeconds] = useState<number>(0);

	const {
		reset,
		register,
		handleSubmit,
		formState: { errors, isDirty, isValid },
	} = useForm<{ email: string }>({
		mode: 'all',
		resolver: yupResolver(recoveryPasswordSchema),
	});

	const startTimer = () => {
		const timerId = setInterval(() => {
			setDelaySeconds((value) => {
				if (value === 1) {
					clearInterval(timerId);
					setBlockSend(false);
				}
				return value - 1;
			});
		}, 1000);
	};

	const onSubmit: SubmitHandler<{ email: string }> = async (data: { email: string }) => {
		await passwordRecovery(data.email);

		toast.success('We sent you a verification email.');

		reset();

		setOnceSend(true);
		setBlockSend(true);
		setDelaySeconds(5); // change to 60

		startTimer();
	};

	return (
		<div className='common-auth'>
			<h2 className='common-auth__title'>Password Recovery</h2>
			<p className='common-auth__sub-title'>
				Please enter your email, and we will send you further instructions.
			</p>

			<form className='common-auth__form' onSubmit={handleSubmit(onSubmit)}>
				<CommonInput
					label='Email'
					name='email'
					type='email'
					placeholder='user@example.com'
					register={register}
					errors={errors?.email}
				/>

				{blockSend && (
					<p id='resend-link'>
						Resend password recovery link again in{' '}
						<b className='text-bold'> {delaySeconds} seconds</b>
					</p>
				)}

				<button
					className='form-btn btn primary'
					type='submit'
					disabled={!isDirty || !isValid || blockSend}>
					submit
				</button>
				{onceSend && (
					<Link to='sing-in' className='form-btn btn secondary'>
						back to sign in
					</Link>
				)}
			</form>
		</div>
	);
};

export default RecoveryPassword;
