import { useEffect, useRef, type MouseEvent } from 'react';
import { useNotes } from '@/contexts/Notes/NotesContext.tsx';

import './NotesModal.css';
import NotesModalContent from './NotesModalContent/NotesModalContent.tsx';

export default function NotesModal() {
	const { isDialogOpen, closeDialog } = useNotes();
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef?.current;

		if (isDialogOpen) {
			if (!dialog?.open) dialog?.showModal();
		} else {
			if (dialog?.open) dialog?.close();
		}
	}, [isDialogOpen]);

	const handleBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
		if (e.target === dialogRef?.current) closeDialog();
	};

	return (
		<dialog
			id="notesModal"
			className="notes-modal"
			ref={dialogRef}
			onCancel={e => {
				e.preventDefault();
				closeDialog();
			}}
			onClick={handleBackdrop}
		>
			<NotesModalContent />
		</dialog>
	);
}
