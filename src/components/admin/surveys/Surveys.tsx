import { useState } from 'react';
import { Link } from 'react-router-dom';

// TODO: dont need for now
// import NeedHelpEmployees from './NeedHelpEmployees';
import { useGetSurveysQuery } from 'services/common/surveysApi';
import { ReactComponent as ChangeStatusIcon } from 'assets/images/icons/status.svg';
import { ReactComponent as VerticalThreeDotIcon } from 'assets/images/icons/vertical-three-dot.svg';
import { ReactComponent as AddIcon } from 'assets/images/icons/plus-black.svg';
import { ReactComponent as SearchIcon } from 'assets/images/icons/search-doc.svg';

import './style.scss';
import clsx from 'clsx';

const items = [
	{
		_id: '62de73d44250f05a5cdceef1',
		name: 'Some Name',
		description: 'Some Description',
		status: 'In progress',
		created_at: '03 April, 17:47',
		invited: 5,
		completed: 4,
		is_red_flag: true,
	},
	{
		_id: '62de73d44250f05a5cdceef1',
		name: 'Some Name',
		description: 'Some Description',
		status: 'In progress',
		created_at: '03 April, 17:47',
		invited: 5,
		completed: 4,
		is_red_flag: true,
	},
	{
		_id: '62de73d44250f05a5cdceef1',
		name: 'Some Name',
		description: 'Some Description',
		status: 'In progress',
		created_at: '03 April, 17:47',
		invited: 5,
		completed: 4,
		is_red_flag: true,
	},
];

const Surveys = () => {
	const [statusQuery] = useState<string | undefined>();
	const { data: surveys, isLoading } = useGetSurveysQuery(statusQuery);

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
				{/* <NeedHelpEmployees /> */}
			</div>
			<div className='table'>
				<div className='table-tab'></div>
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

					{items.length > 0 && (
						<>
							{items.map((survey) => {
								// const isMe = profile?._id === user._id;
								return (
									<div key={survey._id} className={clsx('table-row')}>
										<div className='table-cell'>{survey.name}</div>
										<div className='table-cell'>{survey.description}</div>
										<div className='table-cell one-line-cut'>
											{survey.completed}/{survey.invited}
										</div>
										<div className='table-cell'>
											<span>{survey.status}</span>
										</div>
										<div className='table-cell'>{survey.created_at}</div>
										<div className='table-cell'>
											<VerticalThreeDotIcon />
										</div>
									</div>
								);
							})}
						</>
					)}

					{/* {!isLoading && !users?.total_items && (
							<div className='table-empty'>
								<CommonEmptySearch />
							</div>
						)} */}
				</div>
			</div>
		</div>
	);
};

export default Surveys;
