import NotesModalHeader from './NotesModalHeader/NotesModalHeader.tsx';
import NotesModalForm from './NotesModalForm/NotesModalForm.tsx';

export default function NotesModalContent() {
	return (
		<div className="notes-modal__content">
			<NotesModalHeader />
			<NotesModalForm />
		</div>
	);
}
