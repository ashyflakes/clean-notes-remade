import { Link } from 'react-router';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

import './NotFoundLinks.css';
import { motion } from 'motion/react';

export default function NotFoundLinks() {
	const { t } = useTranslation();

	return (
		<motion.div
			initial={{ opacity: 0, y: -15 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, ease: 'easeOut', type: 'spring' }}
			className="not-found__links"
		>
			<Link to="/" viewTransition className="not-found__link">
				<span>{t('not-found-link')}</span>
				<ArrowRightIcon weight="bold" />
			</Link>
		</motion.div>
	);
}
