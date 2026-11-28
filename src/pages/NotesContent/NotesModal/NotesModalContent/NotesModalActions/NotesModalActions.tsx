import './NotesModalActions.css';

import { useNotes } from '@/contexts/Notes/NotesContext.tsx';
import DangerButton from '@reusable/buttons/DangerButton/DangerButton.tsx';
import AccentButton from '@reusable/buttons/AccentButton/AccentButton.tsx';
import { useTranslation } from 'react-i18next';

export default function NotesModalActions() {
	const { closeDialog } = useNotes();
	const { t } = useTranslation();

	return (
		<div className="notes-modal__actions">
			<DangerButton onClick={closeDialog}>
				{t('modal-cancel')}
			</DangerButton>
			<AccentButton type="submit">
				<span>{t('modal-save')}</span>
			</AccentButton>
		</div>
	);
}
