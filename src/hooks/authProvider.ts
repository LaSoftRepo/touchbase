import { refreshTokens } from 'api/tokens';
import { createAuthProvider } from 'react-token-auth';
import { Maybe } from 'react-token-auth/lib/types';
import { updateTokensBeforeExpiration } from './refreshTokens';

export type Session = { access_token: string; refresh_token: string };

export const { useAuth, authFetch, login, logout, getSession, getSessionState } =
	createAuthProvider<Session>({
		getAccessToken: (session: Session) => session.access_token,
		storage: localStorage,
		onHydratation: (session: Maybe<Session>) =>
			updateTokensBeforeExpiration(session, refreshTokens),
	});
