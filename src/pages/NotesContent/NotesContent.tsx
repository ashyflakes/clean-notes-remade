import NotesHero from './NotesHero/NotesHero.tsx';
import NotesMain from './NotesMain/NotesMain.tsx';
import NotesModal from './NotesModal/NotesModal.tsx';
import { ThemeProvider } from '@/contexts/Theme/ThemeContext.tsx';
import { NotesProvider } from '@/contexts/Notes/NotesContext.tsx';

export default function NotesContent() {
	return (
		<ThemeProvider>
			<NotesProvider>
				<>
					<NotesHero />
					<NotesMain />
					<NotesModal />
				</>
			</NotesProvider>
		</ThemeProvider>
	);
}
