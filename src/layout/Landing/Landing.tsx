import LandingContent from '@/pages/LandingContent/LandingContent.tsx';
import { Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function Landing() {
	const { t, i18n } = useTranslation();
	useEffect(() => {
		document.title = t('landing-title');
	}, [t, i18n.resolvedLanguage]);

	return (
		<Suspense fallback={<p>Loading translations...</p>}>
			<LandingContent />
		</Suspense>
	);
}
