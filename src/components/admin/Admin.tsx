/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { profileApi, useGetProfileQuery } from 'services/common/profileApi';
import { SET_PASSWORD_ROUTE, APP_MODE, IMPORT_TO_PODIO } from 'constants/index';

import CommonHeader from '../common/common-header';
import Employess from './employess/Employess';
import Surveys from './surveys/Surveys';
import SetPassword from 'components/auth/set-password/SetPassword';
import Onboard from './onboard/Onboard';
import CreateSurvey from './create-survey/CreateSurvey';

export const routes = ['surveys', 'employess'];

const Admin = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const location = useLocation()?.pathname.split('/')[2];
	const isCreateSurveyPath = location === 'create-survey';

	const { data: profile, isLoading } = useGetProfileQuery();

	useEffect(() => {
		if (profile && profile.status === 'Inactive') {
			navigate(SET_PASSWORD_ROUTE, { state: { credential: profile._id } });
			dispatch(profileApi.util.resetApiState());
		}
	}, [profile]);

	if (location === SET_PASSWORD_ROUTE) {
		return <SetPassword mode={APP_MODE} />;
	} else if (location === IMPORT_TO_PODIO) {
		return <Onboard />;
	} else {
		return (
			<>
				{!isLoading && (
					<>
						{!isCreateSurveyPath && <CommonHeader profile={profile} />}
						<Routes>
							<Route path={'surveys'} element={<Surveys />} />
							<Route path={routes[1]} element={<Employess profile={profile} />} />
							<Route path='create-survey' element={<CreateSurvey />} />
							<Route path='*' element={<Navigate to='surveys' replace />} />
						</Routes>
					</>
				)}
			</>
		);
	}
};

export default Admin;
