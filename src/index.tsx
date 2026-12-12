import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';

import App from './App';
import reportWebVitals from './reportWebVitals';

import { Provider } from 'react-redux';
import { store } from './redux';

import { createTheme, ThemeProvider } from '@mui/material';

import './assets/scss/index.scss';

const theme = createTheme({
	typography: {
		fontFamily: 'var(--font-family)',
		fontSize: 14,
	},
	palette: {
		primary: {
			main: '#F0B528',
		},
		progress: {
			main: '#F0B528',
		},
		completed: {
			main: '#6CC44B',
		},
		draft: {
			main: '#46596D',
		},
		archived: {
			main: '#959595',
		},
	},
});

declare module '@mui/material/styles' {
	interface Palette {
		progress: Palette['primary'];
		completed: Palette['primary'];
		draft: Palette['primary'];
		archived: Palette['primary'];
	}

	interface PaletteOptions {
		progress: PaletteOptions['primary'];
		completed: PaletteOptions['primary'];
		draft: PaletteOptions['primary'];
		archived: PaletteOptions['primary'];
	}

	interface PaletteColor {
		darker?: string;
	}

	interface SimplePaletteColorOptions {
		darker?: string;
	}
}

declare module '@mui/material/Badge' {
	interface BadgePropsColorOverrides {
		progress: true;
		completed: true;
		draft: true;
		archived: true;
	}
}

const root = createRoot(document.getElementById('root')!);
root.render(
	<BrowserRouter>
		<Provider store={store}>
			<ThemeProvider theme={theme}>
				<App />
			</ThemeProvider>
		</Provider>
	</BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
