import Description from '@reusable/elements/Description/Description.tsx';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function HeroDescription() {
	const { t } = useTranslation();

	return (
		<Description>
			<motion.p
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 1.2, ease: 'easeOut' }}
				className="landing-hero-description__line"
			>
				{t('landing-hero_desc-line1')}
			</motion.p>
			<motion.p
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{
					duration: 1.2,
					ease: 'easeOut',
				}}
				className="landing-hero-description__line"
			>
				{t('landing-hero_desc-line2')}
			</motion.p>
		</Description>
	);
}
