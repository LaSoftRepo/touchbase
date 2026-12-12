import React from 'react';

import './style.scss';
import { Box, Tab, Tabs } from '@mui/material';

type InputProps = {
	tabValue?: string;
	tabValues: string[];
	setTabValue: (arg: any) => void;
};

const TabNavigation = (props: InputProps) => {
	const { tabValue, tabValues, setTabValue } = props;

	const handleChange = (event: React.SyntheticEvent, newValue: string) => {
		setTabValue(newValue);
	};

	return (
		<Box>
			<Tabs
				className='common-tab'
				value={tabValue}
				textColor='inherit'
				indicatorColor='primary'
				onChange={handleChange}>
				{tabValues?.map((item: string, i) => (
					<Tab key={i} className='common-nav-tab' label={item} value={item} />
				))}
			</Tabs>
		</Box>
	);
};

export default TabNavigation;
