import moment from 'moment';
import { Maybe } from 'react-token-auth/lib/types';
import { logout, Session } from './authProvider';

const parseJwt = (token: string) => {
	try {
		return JSON.parse(atob(token.split('.')[1]));
	} catch (e) {
		return null;
	}
};

const isTokenExpired = (exp: number) => {
	if (Date.now() >= exp * 1000) {
		return true;
	}
	return false;
};

const timeBeforeExpired = 5000;

export const updateTokensBeforeExpiration = (session: Maybe<Session>, refreshFunc: () => void) => {
	// console.log('call updateTokensBeforeExpiration', session);

	if (session && session?.access_token) {
		const access_token = parseJwt(session?.access_token);

		if (access_token && access_token.exp) {
			const { exp } = access_token;
			const tokenExpired = isTokenExpired(exp);

			if (!tokenExpired) {
				// Token is active, should refresh it in future

				const millisecondsTillTokenExpired = exp * 1000 - moment().unix() * 1000;

				// console.log(`Token will be active:${millisecondsTillTokenExpired}`);

				if (millisecondsTillTokenExpired <= timeBeforeExpired) {
					// Token in min delay exp time


					refreshFunc();
				} else {
					// Setup timer to update before min time delay

					const timerId = setTimeout(() => {
						refreshFunc();
						clearTimeout(timerId);
					}, millisecondsTillTokenExpired - timeBeforeExpired);
				}
			}
		} else {
			// Clear if no access token

			logout();
		}
	}
};
