import { ReactComponent as EmptyIcon } from 'assets/images/icons/empty-search.svg';
import './style.scss';

const CommonEmptySearch = () => {
	return (
		<div id='empty-search'>
			<EmptyIcon />
			<p className='text-bold'>No results found</p>
			<span>
				We can't find any results matching your filters. Please select different criteria.
			</span>
		</div>
	);
};

export default CommonEmptySearch;
