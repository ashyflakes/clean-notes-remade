import { useTranslation } from 'react-i18next';

import Description from '@reusable/elements/Description/Description.tsx';
import Title from '@reusable/elements/Title/Title.tsx';

import './NotFoundHeader.css';

import { motion } from 'motion/react';

export default function NotFoundHeader() {
	const { t } = useTranslation();

	return (
		<header className="not-found__header">
			<Title>
				<motion.span
					initial={{ opacity: 0, y: -15 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{
						duration: 0.4,
						ease: 'easeOut',
					}}
				>
					{t('not-found-title')}
				</motion.span>
			</Title>
			<Description>
				<motion.p
					initial={{ opacity: 0, y: -15 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{
						duration: 0.7,
						ease: 'easeOut',
						type: 'spring',
					}}
				>
					{t('not-found-description-line1')}
				</motion.p>
				<motion.p
					initial={{ opacity: 0, y: -15 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{
						duration: 0.5,
						ease: 'easeOut',
						type: 'spring',
					}}
				>
					{t('not-found-description-line2')}
				</motion.p>
			</Description>
		</header>
	);
}
