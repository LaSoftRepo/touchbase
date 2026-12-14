import { useState } from 'react';
import { Link } from 'react-router-dom';

// TODO: dont need for now
import NeedHelpEmployees from './NeedHelpEmployees';
import { useGetSurveysQuery } from 'services/common/surveysApi';
import { ReactComponent as ChangeStatusIcon } from 'assets/images/icons/status.svg';
import { ReactComponent as VerticalThreeDotIcon } from 'assets/images/icons/vertical-three-dot.svg';
import { ReactComponent as AddIcon } from 'assets/images/icons/plus-black.svg';
import { ReactComponent as SearchIcon } from 'assets/images/icons/search-doc.svg';
import { ReactComponent as RedFlagIcon } from 'assets/images/icons/red-flag.svg';

import './style.scss';
import clsx from 'clsx';
import TabNavigation from 'components/common/tab-navigation/TabNavigation';
import { STATUSES } from 'constants/index';
import { Badge } from '@mui/material';
import CommonEmptySearch from 'components/common/common-empty-search/CommonEmptySearch';

const CustomBadgeStyle = {
	'& .MuiBadge-badge': {
		fontSize: 9,
		height: 6,
		minWidth: 6,
		marginRight: 1,
	},
};

const Surveys = () => {
	const [tabValue, setTabValue] = useState<string | undefined>('All');
	// TODO const [statusQuery, setStatusQuery] = useState<string | undefined>();
	const { data: surveys, isLoading } = useGetSurveysQuery(
		tabValue !== 'All' ? tabValue : undefined
	);
	const tabValues = ['All', 'In progress', 'Completed', 'Draft', 'Archived'];

	if (!surveys) return null;

	if (!isLoading && !surveys?.total_items) {
		return (
			<div className='common-page-container surveys-container'>
				<div className='common-page-container__header'>
					<h1>Surveys</h1>
					<div className='empty-surveys'>
						<SearchIcon />
						<h4 className='text-bold'>Surveys will be shown here</h4>
						<Link to='/admin/create-survey' className='btn primary'>
							Create survey
						</Link>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className='common-page-container surveys-container'>
			<div className='common-page-container__header'>
				<h1>Surveys</h1>
				<Link to='/admin/create-survey' className='btn primary icon-left add-surveys'>
					<AddIcon />
					Create survey
				</Link>
			</div>

			<div className='surveys-container__cards'>
				{/* TODO: temporary hide */}
				<NeedHelpEmployees />
			</div>
			<div className='table'>
				<div className='table-tab'>
					<TabNavigation tabValues={tabValues} tabValue={tabValue} setTabValue={setTabValue} />
				</div>
				<div className='table-content'>
					<header className='table-row'>
						<div className='table-cell'>Survey Name</div>
						<div className='table-cell'>Description</div>
						<div className='table-cell'>Responded</div>
						<div className='table-cell'>
							Status
							{/* <ChangeStatusIcon /> */}
						</div>
						<div className='table-cell'>
							Created
							<ChangeStatusIcon />
						</div>
						<div className='table-cell'></div>
					</header>

					{surveys.total_items > 0 && (
						<>
							{surveys.items.map((survey) => (
								<div key={survey._id} className={clsx('table-row', 'table-list')}>
									<div className='table-cell'>{survey.name}</div>
									<div className='table-cell'>{survey.description}</div>
									<div className='table-cell one-line-cut'>
										{survey.completed}/{survey.invited}
										{survey.is_red_flag && <RedFlagIcon style={{ marginLeft: 15 }} />}
									</div>
									<div className='table-cell'>
										<Badge color={STATUSES(survey.status)} sx={CustomBadgeStyle} variant='dot' />
										<span>{survey.status}</span>
									</div>
									<div className='table-cell'>{survey.created_at}</div>
									<div className='table-cell'>
										<VerticalThreeDotIcon />
									</div>
								</div>
							))}
						</>
					)}

					{!isLoading && !surveys?.total_items && (
						<div className='table-empty'>
							<CommonEmptySearch />
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default Surveys;
