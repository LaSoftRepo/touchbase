import React from 'react';
import { ReactComponent as CircularPrimaryIcon } from 'assets/images/icons/circular_progress_primary.svg';
import { ReactComponent as CircularSecondaryIcon } from 'assets/images/icons/circular_progress_secondary.svg';

import './style.scss';

type TLoaderMode = 'primary' | 'secondary';

interface CommonLoaderProps {
	text: string;
	mode: TLoaderMode;
	description?: string;
	className?: string;
}

const CommonLoader = (props: CommonLoaderProps) => {
	const { text, mode, description, className } = props;

	const _getSpinner = (mode: TLoaderMode) => {
		switch (mode) {
			case 'primary':
				return <CircularPrimaryIcon />;
			case 'secondary':
				return <CircularSecondaryIcon />;
			default:
				break;
		}
	};

	return (
		<div
			className={`common-loader  ${className ? className : ''} common-loader--${mode}`}>
			<span className='loading-spinner'>{_getSpinner(mode)}</span>
			<span className='loading-text'>{text}</span>
			{description && <p className='loading-text'>{description}</p>}
		</div>
	);
};

export default CommonLoader;
