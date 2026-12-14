import Modal, { Props } from 'react-modal';
import { ReactComponent as CloseIcon } from 'assets/images/icons/close.svg';

import './style.scss';

Modal.setAppElement('#root');

export interface ModalProps extends Omit<Props, 'onRequestClose'> {
	isLoader?: boolean;
	onRequestClose?(event: React.MouseEvent | React.KeyboardEvent): void;
}

const CommonModal = (props: ModalProps) => {
	return (
		<Modal
			{...props}
			className={`common-modal ${props.className ? props.className : ''}`}
			overlayClassName={`overlay-common-modal ${props.overlayClassName}`}>
			{!props.isLoader && <CloseIcon className='close-icon' onClick={props.onRequestClose} />}
			{props.children}
		</Modal>
	);
};

export default CommonModal;
