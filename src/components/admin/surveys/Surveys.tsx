import { useState } from 'react';
import { Link } from 'react-router-dom';

// TODO: dont need for now
// import NeedHelpEmployees from './NeedHelpEmployees';
import { useGetSurveysQuery } from 'services/common/surveysApi';
import { ReactComponent as AddIcon } from 'assets/images/icons/plus-black.svg';
import { ReactComponent as SearchIcon } from 'assets/images/icons/search-doc.svg';

import './style.scss';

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
		</div>
	);
};

export default Surveys;
