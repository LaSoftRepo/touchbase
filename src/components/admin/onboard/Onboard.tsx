import React from 'react';
import { ReactComponent as OnboardIcon } from 'assets/images/icons/onboard.svg';

import './style.scss';

const Onboard = () => {
	return (
		<div className='onboard-container'>
			<h2 className='text-bold'>TouchBase</h2>
			<div className='onboard-container__content'>
				<h1>Employees Import</h1>
				<OnboardIcon />
				<p>
					Import employees list from the external HR system in order to start <br /> working with TouchBase App.
				</p>
				<button className='btn primary'>import</button>
			</div>
		</div>
	);
};

export default Onboard;
