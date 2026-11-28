import './LandingHeroContent.css';
import LandingHeroHeader from './LandingHeroHeader/LandingHeroHeader.tsx';
import LandingHeroLinks from './LandingHeroLinks/LandingHeroLinks.tsx';

export default function LandingHeroContent() {
	return (
		<div className="landing-hero__content">
			<LandingHeroHeader />
			<LandingHeroLinks />
		</div>
	);
}
