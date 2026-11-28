import { motion } from 'motion/react';
import Title from '@reusable/elements/Title/Title.tsx';
import { useTranslation } from 'react-i18next';

export default function HeroTitle() {
	const { t } = useTranslation();
	return (
		<Title>
			<motion.span
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.8, ease: 'easeOut' }}
			>
				{t('landing-hero_title')}
			</motion.span>
		</Title>
	);
}
