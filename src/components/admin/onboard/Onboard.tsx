import React from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

import { ReactComponent as OnboardIcon } from 'assets/images/icons/onboard.svg';

import { usePodioImportMutation } from 'services/common/usersApi';
import CommonLoader from 'components/common/common-loader/CommonLoader';

import './style.scss';

const Onboard = () => {
	const navigate = useNavigate();
	const [importToPodio, { isLoading }] = usePodioImportMutation();
	const onImportToPodio = async () => {
		const _successCallback = () => {
			toast.success('User is successfully imported to the HR system');
			navigate('/', { replace: true });
		};
		const res: any = await importToPodio({});
		if (res?.status === 200 || res?.data === 200) _successCallback();
	};

	return (
		<div className='onboard-container'>
			<h2 className='text-bold'>TouchBase</h2>
			<div className='onboard-container__content'>
				<h1>Employees Import</h1>
				<OnboardIcon />
				<p className='onboard-container__content--text'>
					Import employees list from the external HR system in order to start <br /> working with TouchBase App.
				</p>
				{isLoading ? (
					<CommonLoader
						className='loader-wrapper'
						text={'Processing...'}
						description='The process takes a few minutes'
						mode={'secondary'}
					/>
				) : (
					<button onClick={onImportToPodio} className='btn primary'>
						import
					</button>
				)}
			</div>
		</div>
	);
};

export default Onboard;
