import 'modern-normalize/modern-normalize.css';
import '@mantine/core/styles.css';
import '@fontsource-variable/montserrat';

import '../styles/Root.css';
import '../styles/App.css';

import Routing from '@/routing/Routing.tsx';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

export default function App() {
	const { i18n } = useTranslation();

	useEffect(() => {
		document.documentElement.lang =
			i18n.resolvedLanguage ??
			i18n.language;
	}, [i18n.resolvedLanguage, i18n.language]);

	return <Routing />;
}
