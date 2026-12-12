import { Link, useNavigate } from 'react-router-dom';
import { SubmitHandler, useForm } from 'react-hook-form';

import { signIn } from 'api/auth';
import { login } from 'hooks/authProvider';

import CommonInput from '../../common/input/CommonInput';

import { yupResolver } from '@hookform/resolvers/yup';

import { ISignIn } from '../../../interfaces/IAuth';
import { signInSchema } from '../../../schemas/AuthSchemas';

import '../style.scss';

const SignIn = ({ title, subtitle }: { title?: string; subtitle?: string }) => {
	const navigate = useNavigate();
	const {
		register,
		handleSubmit,
		formState: { errors, isDirty, isValid },
	} = useForm<ISignIn>({
		mode: 'all',
		resolver: yupResolver(signInSchema),
	});

	const onSubmit: SubmitHandler<ISignIn> = async (data: ISignIn) => {
		const tokens = await signIn(data);
		if (tokens) {
			login(tokens);
			navigate('/');
		}
	};

	return (
		<div className='common-auth'>
			<h2 className='common-auth__title'>{title || 'Sign In'}</h2>
			<p className='common-auth__sub-title'>{subtitle || 'Login with your corporate email.'}</p>
			<form className='common-auth__form' onSubmit={handleSubmit(onSubmit)}>
				<CommonInput
					label='Email'
					name='email'
					type='email'
					placeholder='user@example.com'
					register={register}
					errors={errors?.email}
				/>
				<CommonInput
					label='Password'
					name='password'
					type='password'
					placeholder='Enter your password'
					register={register}
					errors={errors?.password}
				/>
				{!title && (
					<Link to='/auth/password-recovery' id='forgot-psw'>
						Forgot password?
					</Link>
				)}
				<button className='form-btn btn primary' type='submit' disabled={!isDirty || !isValid}>
					{title ? 'Sign Up' : 'Sign In'}
				</button>
			</form>
		</div>
	);
};

export default SignIn;
