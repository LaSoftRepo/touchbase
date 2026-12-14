import './style.scss';

const needHelpEmployees = () => {
	return (
		<div className='need-help-employees'>
			<div className='need-help-employees__list'>
				{new Array(4).fill(1).map(() => (
					<div className='need-help-employees__item'>
						<div className='need-help-employees__item-info'>
							<span>Survey 1</span>
							<span>5 min ago</span>
						</div>
						<div>
							<span>Olena Shtokalko</span>
							<span>(067) 55-555-55</span>
						</div>
						<div>
							<button className='need-help'>Need help</button>
							<button className='btn primary-text'>add note</button>
						</div>
					</div>
				))}
			</div>
			<div className='need-help-employees__item need-help-employees__more' style={{ width: 300 }}>
				+2
			</div>
		</div>
	);
};

export default needHelpEmployees;
