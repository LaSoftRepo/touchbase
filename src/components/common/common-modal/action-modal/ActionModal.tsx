import CommonModal, { ModalProps } from '../CommonModal';

export interface ActionModalProps extends ModalProps {
	titleText: string;
	subTitleText?: string;
	cancelText?: string;
	submitText: string;
	onSuccess: () => void;
	onRequestCloseWithAction?: () => void;
}

const ActionModal = (props: ActionModalProps) => {
	return (
		<CommonModal {...props}>
			<h4 className='common-modal__action-title text-bold'>{props.titleText}</h4>
			<span className='common-modal__action-subtitle'>{props.subTitleText}</span>
			<div className='common-modal__action'>
				<button
					className='btn'
					onClick={
						props.onRequestCloseWithAction ? props.onRequestCloseWithAction : props.onRequestClose
					}>
					{props.cancelText || 'Cancel'}
				</button>
				<button className='btn primary' onClick={props.onSuccess}>
					{props.submitText}
				</button>
			</div>
		</CommonModal>
	);
};

export default ActionModal;
