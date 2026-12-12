import { useEffect, useState } from 'react';

import { ModalProps } from 'components/common/common-modal/CommonModal';
import CommonModal from 'components/common/common-modal';

import { ReactComponent as ArrowDownIcon } from 'assets/images/icons/arrowDown.svg';
import { ReactComponent as PencilIcon } from 'assets/images/icons/pencil.svg';

import './style.scss';
import clsx from 'clsx';

interface NeedHelpModalProps extends ModalProps {
	data?: any | undefined;
	onRequestClose?: any;
}

const NeedHelpModal = (props: NeedHelpModalProps) => {
	const { data } = props;
	const [otherData, setOtherData] = useState<any>([]);
	const closeModal = (e: any) => {
		props?.onRequestClose(e);
	};

	useEffect(() => {
		if (data) {
			const newItem = data?.items.slice(4);
			setOtherData({ total_items: newItem.length, items: newItem });
		}
	}, [data]);

	return (
		<CommonModal {...props} style={{ content: { maxWidth: 889 } }}>
			<div className='need-help-content'>
				<h4 className='text-medium'>Emergency requests</h4>
				<div className='table'>
					<div className='table-content'>
						<header className='table-row'>
							<div className='table-cell'>Created</div>
							<div className='table-cell'>Survey Name</div>
							<div className='table-cell'>Employees name</div>
							<div className='table-cell'>Phone number</div>
							<div className='table-cell'>Feedback</div>
							<div className='table-cell'>Note</div>
						</header>

						{otherData?.total_items > 0 && (
							<>
								{otherData.items.map((survey: any) => (
									<div key={survey._id} className={clsx('table-row', 'table-list')}>
										<div className='table-cell'>{survey.finished_at}</div>
										<div className='table-cell'>{survey.survey_name}</div>
										<div className='table-cell'>{survey.user_name}</div>
										<div className='table-cell one-line-cut'>{survey.user_phone}</div>
										<div className='table-cell'>
											<button className='need-help'>
												{survey.feedback} <ArrowDownIcon style={{ marginLeft: 2 }} />
											</button>
										</div>
										<div className='table-cell'>
											{survey.note ? (
												<div>
													{survey.note.slice(0, 20)}
													{survey.note.length > 21 && '...'}
													<PencilIcon style={{ marginLeft: 2 }} />
												</div>
											) : (
												<button className='btn primary-text'>add note</button>
											)}
										</div>
									</div>
								))}
							</>
						)}
					</div>
				</div>
				<div className='common-modal__action'>
					<button className='btn primary' onClick={closeModal}>
						Close
					</button>
				</div>
			</div>
		</CommonModal>
	);
};

export default NeedHelpModal;
