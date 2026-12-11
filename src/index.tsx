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
	},
});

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
