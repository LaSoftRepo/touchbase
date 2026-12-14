import React from 'react';
import { Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';

import { SET_PASSWORD_ROUTE, AUTH_MODE } from 'constants/index';

import SignIn from './sign-in';
import RecoveryPassword from './recovery-password';
import SetPassword from './set-password';

import { ReactComponent as Logo } from 'assets/images/content/auth-bg.svg';
import { ReactComponent as Decor } from 'assets/images/content/auth-elements.svg';
// import { ReactComponent as Rectangle } from '../../assets/images/content/sq2.svg';

import './style.scss';

const Auth = () => {
	const location = useLocation()?.pathname.split('/')[2];
	const [searchParams] = useSearchParams();

	if (location === SET_PASSWORD_ROUTE) {
		const token = searchParams.get('token');
		return <SetPassword mode={AUTH_MODE} credential={token} />;
	} else {
		return (
			<section className='auth'>
				<div className='common-left-view'>
					<h2 className='text-bold'>TouchBase</h2>
					<Logo id='auth-bg' />
					<Decor id='auth-decor' />
				</div>

				<div className='common-auth-container'>
					<Routes>
						<Route path='sign-in' element={<SignIn />}></Route>
						<Route
							path='sign-up'
							element={
								<SignIn
									title='Welcome to TouchBase'
									subtitle='Register account with your corporate email'
								/>
							}></Route>
						<Route path='password-recovery' element={<RecoveryPassword />}></Route>
						<Route path='*' element={<Navigate to='sign-in' />}></Route>
					</Routes>
				</div>
			</section>
		);
	}
};

export default Auth;
