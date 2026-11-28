import './LandingHeroHeader.css';
import HeroTitle from '@/pages/LandingContent/LandingHero/LandingHeroContent/LandingHeroHeader/HeroTitle/HeroTitle.tsx';
import HeroDescription from '@/pages/LandingContent/LandingHero/LandingHeroContent/LandingHeroHeader/HeroDescription/HeroDescription.tsx';

export default function LandingHeroHeader() {
	return (
		<div className="landing-hero__header">
			<HeroTitle />
			<HeroDescription />
		</div>
	);
}
