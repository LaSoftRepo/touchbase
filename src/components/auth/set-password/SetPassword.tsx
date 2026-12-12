import { useLocation, useNavigate } from 'react-router-dom';
import { SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import clsx from 'clsx';

import { resetPassword } from 'api/auth';
import { setPasswordInactiveUser } from 'api/users';

import { INewPassword } from '../../../interfaces/IAuth';
import { AUTH_MODE, APP_MODE, IMPORT_TO_PODIO } from 'constants/index';

import { yupResolver } from '@hookform/resolvers/yup';
import {
	setPasswordSchema,
	LOWERCASE_LETER_REGEX,
	SPECIAL_SYMBOLS_REGEX,
	UPPERCASE_LETER_REGEX,
} from '../../../schemas/AuthSchemas';

import CommonInput from '../../common/input/CommonInput';

import { ReactComponent as Logo } from 'assets/images/content/auth-bg.svg';
import { ReactComponent as Decor } from 'assets/images/content/auth-elements.svg';

interface SetPasswordProps {
	mode: 'auth' | 'app';
	credential?: string | undefined | null;
}

const SetPassword = ({ mode, credential }: SetPasswordProps) => {
	const navigate = useNavigate();
	const { state } = useLocation();

	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm<INewPassword>({
		mode: 'onChange',
		resolver: yupResolver(setPasswordSchema),
	});

	const passwordValue = watch('password');

	const _getIsSuccess = (value: string, index: number) => {
		switch (index) {
			case 1:
				return value && value.match(LOWERCASE_LETER_REGEX);
			case 2:
				return value && value.match(UPPERCASE_LETER_REGEX);
			case 3:
				return value && value.match(SPECIAL_SYMBOLS_REGEX);
			case 4:
				return value && value.length > 7;
			case 5:
				return value && value.length < 23;
			default:
				return false;
		}
	};

	const onSubmit: SubmitHandler<INewPassword> = async ({ password }: INewPassword) => {
		const _successCallback = () => {
			toast.success('Password was updated');
			navigate('/', { replace: true });
		};

		const _importPodioCallback = () => {
			toast.success('Password was updated');
			navigate(IMPORT_TO_PODIO, { state: { credential: state.credential } });
		};

		if (mode === AUTH_MODE && credential) {
			const res = await resetPassword({ token: credential, password });
			if (res) _successCallback();
		}

		if (mode === APP_MODE && state.credential) {
			const res = await setPasswordInactiveUser({ userId: state.credential, password });
			if (res) _importPodioCallback();
		}
	};

	return (
		<section className='auth'>
			<div className='common-left-view'>
				<h2 className='text-bold'>TouchBase</h2>
				<Logo id='auth-bg' />
				<Decor id='auth-decor' />
			</div>
			<div className='common-auth-container'>
				<div className='common-auth'>
					<h2 className='common-auth__title'>Set Password</h2>
					<p className='common-auth__sub-title'>Follow requierements to set strong password.</p>
					<form className='common-auth__form' onSubmit={handleSubmit(onSubmit)}>
						<CommonInput
							label='New Password'
							name='password'
							type='password'
							placeholder='Enter your password'
							register={register}
						/>

						<ul className='password-tips'>
							<li className={clsx({ success: _getIsSuccess(passwordValue, 1) })}>1 lower case</li>
							<li className={clsx({ success: _getIsSuccess(passwordValue, 2) })}>1 upper case</li>
							<li className={clsx({ success: _getIsSuccess(passwordValue, 3) })}>
								1 special symbol
							</li>
							<li className={clsx({ success: _getIsSuccess(passwordValue, 4) })}>
								8 characters minimum
							</li>
							<li className={clsx({ success: _getIsSuccess(passwordValue, 5) })}>
								No longer than 24 characters
							</li>
						</ul>

						<CommonInput
							label='Confirm New password'
							name='confirm_password'
							type='password'
							placeholder='Enter your password'
							register={register}
							errors={errors?.confirm_password}
						/>
						<button
							className='form-btn btn primary'
							type='submit'
							// disabled={!isDirty || !isValid}
						>
							submit
						</button>
					</form>
				</div>
			</div>
		</section>
	);
};

export default SetPassword;
