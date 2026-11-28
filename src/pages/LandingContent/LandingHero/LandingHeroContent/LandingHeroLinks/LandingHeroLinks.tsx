import { Link } from 'react-router';
import { motion } from 'motion/react';

import './LandingHeroLinks.css';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

export default function LandingHeroLinks() {
	const { t } = useTranslation();

	return (
		<motion.div
			initial={{ opacity: 0, y: -20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 1, ease: 'easeOut', type: 'spring' }}
			className="landing-hero__cta-buttons"
		>
			<Link
				to="/notes"
				className="landing-hero__notes-link"
				viewTransition
			>
				<span>{t('landing-hero-btn')}</span>
				<ArrowRightIcon weight="bold" />
			</Link>
		</motion.div>
	);
}
