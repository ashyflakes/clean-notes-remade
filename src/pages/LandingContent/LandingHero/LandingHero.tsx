import LandingHeroContent from './LandingHeroContent/LandingHeroContent.tsx';
import Nav from '@reusable/containers/nav/Nav/Nav.tsx';
import NavLogo from '@reusable/elements/nav/NavLogo/NavLogo.tsx';
import NavList from '@reusable/elements/nav/NavList/NavList.tsx';
import Hero from '@reusable/containers/hero/Hero.tsx';

import { ThemeToggle } from '@individual/ThemeToggle/ThemeToggle.tsx';
import { useTheme } from '@/hooks/useTheme/useTheme.tsx';
import NavLink from '@reusable/elements/nav/NavLink/NavLink.tsx';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '@individual/LanguageSwitcher/LanguageSwitcher.tsx';

export default function LandingHero() {
	const { theme, toggle } = useTheme();
	const { t } = useTranslation();

	return (
		<Hero>
			<Nav>
				<NavLogo />
				<NavList>
					<li>
						<NavLink to="/notes">
							<span>{t('landing-nav-link')}</span>
						</NavLink>
					</li>
					<li>
						<ThemeToggle theme={theme} onToggle={toggle} />
					</li>
					<li>
						<LanguageSwitcher />
					</li>
				</NavList>
			</Nav>

			<LandingHeroContent />
		</Hero>
	);
}
