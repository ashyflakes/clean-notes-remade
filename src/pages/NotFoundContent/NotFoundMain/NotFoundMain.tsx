import NotFoundHeader from '@/pages/NotFoundContent/NotFoundMain/NotFoundHeader/NotFoundHeader.tsx';
import NotFoundLinks from '@/pages/NotFoundContent/NotFoundMain/NotFoundLinks/NotFoundLinks.tsx';
import Nav from '@reusable/containers/nav/Nav/Nav.tsx';
import NavLogo from '@reusable/elements/nav/NavLogo/NavLogo.tsx';

import './NotFoundMain.css';
import NavList from '@reusable/elements/nav/NavList/NavList.tsx';
import { ThemeToggle } from '@individual/ThemeToggle/ThemeToggle.tsx';
import { useTheme } from '@/hooks/useTheme/useTheme.tsx';
import LanguageSwitcher from '@individual/LanguageSwitcher/LanguageSwitcher.tsx';

export default function NotFoundMain() {
	const { theme, toggle } = useTheme();

	return (
		<main id="notFoundMain" className="not-found__main">
			<Nav>
				<NavLogo />
				<NavList>
					<li>
						<ThemeToggle theme={theme} onToggle={toggle} />
					</li>
					<li>
						<LanguageSwitcher />
					</li>
				</NavList>
			</Nav>
			<section className="not-found__content">
				<NotFoundHeader />
				<NotFoundLinks />
			</section>
		</main>
	);
}
