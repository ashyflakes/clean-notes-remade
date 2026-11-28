import './NotesMain.css';

import { NoteCard } from '@individual/NoteCard/NoteCard.tsx';
import { useNotes } from '@/contexts/Notes/NotesContext.tsx';
import { NoteEmptyState } from '@individual/NoteEmptyState/NoteEmptyState.tsx';

import { motion, AnimatePresence } from 'motion/react';
import {
	itemVariants,
	containerVariants,
} from './NotesAnimations/NotesAnimations.ts';
import { useTranslation } from 'react-i18next';
import { QuestionMarkIcon } from '@phosphor-icons/react';

export default function NotesMain() {
	const { notes, searchQuery, openCreate, openEdit, deleteNote, togglePin } =
		useNotes();

	const { t } = useTranslation();

	if (notes.length === 0 && !searchQuery.trim())
		return <NoteEmptyState onAdd={openCreate} />;

	return (
		<main id="notesMain" className="notes__main">
			{notes.length === 0 ? (
				<p className="notes-main__no-results">
					<QuestionMarkIcon weight="bold" size={32} />
					{t('search-bar--not-found')} «{searchQuery}»
				</p>
			) : (
				<motion.section
					className="notes-main__section"
					variants={containerVariants}
					initial="hidden"
					animate="visible"
				>
					<AnimatePresence>
						{notes.map(note => (
							<NoteCard
								key={note.id}
								note={note}
								onEdit={() => openEdit(note.id)}
								onDelete={() => deleteNote(note.id)}
								onTogglePin={() => togglePin(note.id)}
								variants={itemVariants}
							/>
						))}
					</AnimatePresence>
				</motion.section>
			)}
		</main>
	);
}
