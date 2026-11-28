import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/Base.css';
import '@/i18n/i18n.ts';
import App from './App.tsx';
import { BrowserRouter } from 'react-router';
import { MantineProvider } from '@mantine/core';
import { IconContext } from '@phosphor-icons/react';
import { ThemeProvider } from '@/contexts/Theme/ThemeContext.tsx';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<BrowserRouter>
			<MantineProvider defaultColorScheme="light">
				<ThemeProvider>
					<IconContext value={{ size: 24 }}>
						<App />
					</IconContext>
				</ThemeProvider>
			</MantineProvider>
		</BrowserRouter>
	</StrictMode>,
);
