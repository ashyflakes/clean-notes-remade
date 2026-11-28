import { useNotes } from '@/contexts/Notes/NotesContext.tsx';
import { useThemeContext } from '@/contexts/Theme/ThemeContext.tsx';
import { ThemeToggle } from '@individual/ThemeToggle/ThemeToggle.tsx';

import './NotesNavButtons.css';
import AccentButton from '@reusable/buttons/AccentButton/AccentButton.tsx';
import { PlusIcon } from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '@individual/LanguageSwitcher/LanguageSwitcher.tsx';

export default function NotesNavButtons() {
	const { openCreate } = useNotes();
	const { theme, toggle } = useThemeContext();
	const { t } = useTranslation();

	return (
		<div className="notes-nav__buttons">
			<AccentButton onClick={openCreate} iconOnly={false} type="button">
				{t('notes-add-btn')}
				<PlusIcon weight="bold" size={18} />
			</AccentButton>
			<ThemeToggle theme={theme} onToggle={toggle} />
			<LanguageSwitcher />
		</div>
	);
}
