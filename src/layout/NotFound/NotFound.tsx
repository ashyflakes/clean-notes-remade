import NotFoundContent from '@/pages/NotFoundContent/NotFoundContent.tsx';
import { Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
	const { t, i18n } = useTranslation();
	useEffect(() => {
		document.title = t('notfound-title');
	}, [t, i18n.resolvedLanguage]);

	return (
		<Suspense fallback={<p>Loading translations...</p>}>
			<NotFoundContent />
		</Suspense>
	);
}
