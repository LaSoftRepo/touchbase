import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { getSession, useAuth } from 'hooks/authProvider';
import { ToastContainer } from 'react-toastify';

import Admin from './components/admin';
import Auth from './components/auth';

import 'react-toastify/dist/ReactToastify.css';

const App = () => {
	let location = useLocation();
	const [logged, setIsLogged] = useState<boolean | null>(null);

	// For call onHydratation in authProvider

	useAuth();

	const _getSession = async () => {
		const session = await getSession();
		setIsLogged(!!session);
	};

	useEffect(() => {
		_getSession();
	}, [location.pathname]);

	if (logged === null) {
		return null;
	}

	return (
		<>
			{logged && (
				<Routes>
					<Route path='admin/*' element={<Admin />} />
					<Route path='*' element={<Navigate to='/admin' replace />} />
				</Routes>
			)}

			{!logged && (
				<Routes>
					<Route path='/auth/*' element={<Auth />} />
					<Route path='*' element={<Navigate to='/auth' replace />} />
				</Routes>
			)}

			<ToastContainer
				position='bottom-center'
				theme={'colored'}
				style={{ width: 'fit-content' }}
				autoClose={3000}
				newestOnTop={true}
				rtl={false}
				limit={5}
				pauseOnFocusLoss={false}
				hideProgressBar
				closeOnClick
				draggable
				pauseOnHover
			/>
		</>
	);
};

export default App;
