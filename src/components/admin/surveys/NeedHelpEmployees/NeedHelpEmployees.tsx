import { useGetSurveyHelpResponseQuery } from 'services/common/surveysApi';
import './style.scss';
import { ReactComponent as ArrowDownIcon } from 'assets/images/icons/arrowDown.svg';
import { ReactComponent as PencilIcon } from 'assets/images/icons/pencil.svg';

import NeedHelpModal from 'components/common/need-help-modal/needHelpModal';
import { useToggle } from 'hooks/useToggleHook';
const NeedHelpEmployees = () => {
	const { data: surveysHelpList } = useGetSurveyHelpResponseQuery('');
	const { isOpen, open, close } = useToggle();

	return (
		<div className='need-help-employees'>
			<NeedHelpModal isOpen={isOpen} onRequestClose={close} data={surveysHelpList} />
			<div className='need-help-employees__list'>
				{surveysHelpList?.items.slice(0, 4).map((item, i) => (
					<div className='need-help-employees__item' key={i}>
						<div className='need-help-employees__item-info need-help-employees__item__list'>
							<span>{item.survey_name}</span>
							<span>{item.finished_at}</span>
						</div>
						<div className='need-help-employees__item__list'>
							<span>{item.user_name}</span>
							<span>{item.user_phone}</span>
						</div>
						<div className='need-help-employees__item__list'>
							<button className='need-help'>
								{item.feedback} <ArrowDownIcon style={{ marginLeft: 2 }} />
							</button>

							{item.note ? (
								<div className='note'>
									{item.note.slice(0, 20)}
									{item.note.length > 21 && '...'}
									<PencilIcon style={{ marginLeft: 2 }} />
								</div>
							) : (
								<button className='btn primary-text'>add note</button>
							)}
						</div>
					</div>
				))}
			</div>
			<div
				onClick={() => open()}
				className='need-help-employees__item need-help-employees__more'
				style={{ width: 300 }}>
				<div className='need-help-employees__more__btn'>
					{surveysHelpList?.items && surveysHelpList?.items.slice(4).length <= 99
						? surveysHelpList?.items.slice(4).length
						: '99'}
					+
				</div>
			</div>
		</div>
	);
};

export default NeedHelpEmployees;
