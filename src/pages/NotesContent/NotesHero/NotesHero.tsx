import Nav from '@reusable/containers/nav/Nav/Nav.tsx';
import NotesNavButtons from '../NotesNav/NotesNavButtons/NotesNavButtons.tsx';
import NavLogo from '@reusable/elements/nav/NavLogo/NavLogo.tsx';
import Hero from '@reusable/containers/hero/Hero.tsx';
import NavSearchBar from '@reusable/elements/nav/NavSearchBar/NavSearchBar.tsx';
import { useNotes } from '@/contexts/Notes/NotesContext.tsx';

export default function NotesHero() {
	const { setSearchQuery, searchQuery } = useNotes();

	return (
		<Hero>
			<Nav>
				<NavLogo />
				<NavSearchBar
					onChange={setSearchQuery}
					value={searchQuery}
					marginCentered
				/>
				<NotesNavButtons />
			</Nav>
		</Hero>
	);
}
