import axios from 'axios';
import { API_URL } from 'constants/api';
import { getSession, Session } from 'hooks/authProvider';
import { refreshTokens } from './tokens';

const HTTP = axios.create({
	baseURL: API_URL,
});

HTTP.interceptors.request.use(
	async (config) => {
		const { url } = config;
		const session: Session | null = await getSession();

		if (url?.includes('auth')) {
			return config;
		}

		if (url?.includes('/refresh')) {
			config.headers.Authorization = `Bearer ${session?.refresh_token}`;
			return config;
		}

		// Add auth token

		config.headers.Authorization = `Bearer ${session?.access_token}`;

		return config;
	},
	(error) => Promise.reject(error)
);

HTTP.interceptors.response.use(
	(res) => res,
	async (err) => {
		const {
			status,
			data: { msg },
		} = err.response;
		if (status === 401 && msg === 'Token has expired') {
			await refreshTokens();
		}

		return Promise.reject(err);
	}
);

export default HTTP;
