import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Box, Tab, Tabs } from '@mui/material';
import { routes } from 'components/admin/Admin';
import { logout } from 'hooks/authProvider';
import { logoutTokens } from 'api/tokens';
import { useToggle } from 'hooks/useToggleHook';

import ActionModal from '../common-modal/action-modal/ActionModal';
import { IUser } from 'interfaces/IUser';

import { ReactComponent as LogoIcon } from 'assets/images/icons/logo.svg';
import { ReactComponent as BellIcon } from 'assets/images/icons/bell.svg';
import { ReactComponent as ExitIcon } from 'assets/images/icons/exit.svg';
import { ReactComponent as CloseIcon } from 'assets/images/icons/close.svg';

import './style.scss';

interface CommonHeaderProps {
	profile?: IUser;
	onClose?: () => void;
	isTabs?: boolean;
}

const CommonHeader = (props: CommonHeaderProps) => {
	const { profile, onClose, isTabs = true } = props;

	const navigate = useNavigate();
	const location = useLocation()?.pathname.split('/')[2];
	const isCreateSurveyPath = location === 'create-survey';
	const { isOpen, open, close } = useToggle();

	const handleLogout = async () => {
		await logoutTokens();
		logout();
		navigate('/auth/sign-in');
	};

	return (
		<>
			<ActionModal
				isOpen={isOpen}
				onRequestClose={close}
				onSuccess={handleLogout}
				titleText='log out'
				subTitleText='Are you sure you want to log out?'
				submitText='log out'
			/>
			<header className={`common-header ${isCreateSurveyPath ? 'common-header--no-tabs' : ''}`}>
				<LogoIcon />

				{isTabs ? (
					<>
						<Box>
							<Tabs
								className='common-nav'
								value={routes.includes(location) ? location : false}
								textColor='inherit'
								indicatorColor='primary'>
								<Tab
									className='common-nav-tab'
									label='Surveys'
									value={routes[0]}
									component={Link}
									to={routes[0]}
								/>
								<Tab
									className='common-nav-tab'
									label='Employees Managment'
									value={routes[1]}
									component={Link}
									to={routes[1]}
								/>
							</Tabs>
						</Box>

						{profile && (
							<div className='common-header__controls'>
								<BellIcon />
								<div className='profile'>
									<p className='profile__name'>{profile.full_name}</p>
									<span className='profile__role'>{profile.role}</span>
								</div>
								<ExitIcon onClick={open} />
							</div>
						)}
					</>
				) : (
					<span className='common-header__close-btn' onClick={onClose}>
						<CloseIcon />
					</span>
				)}
			</header>
		</>
	);
};

export default CommonHeader;
