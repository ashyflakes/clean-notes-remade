import './NoteCardContent.css';
import type { Note } from '@/types/Note/Note.ts';
import Description from '@reusable/elements/Description/Description.tsx';
import Title from '@reusable/elements/Title/Title.tsx';
import { Badge, Group } from '@mantine/core';

type Props = {
	note: Note;
};

export default function NoteCardContent({ note }: Props) {
	const { bold, italic, underline } = note.formatting ?? {};

	return (
		<div className="notes-main-card__content">
			<div
				className={[
					bold ? 'note-format-bold' : '',
					italic ? 'note-format-italic' : '',
					underline ? 'note-format-underline' : '',
				]
					.filter(Boolean)
					.join(' ')}
			>
				<Title forNote>{note.title}</Title>
				<Description forNote>{note.content}</Description>
			</div>

			{note.tags && note.tags.length > 0 && (
				<Group gap="xs" mt="sm" className="notes-main-card__tags">
					{note.tags.map(tag => (
						<Badge key={tag} variant="dark" size="md">
							{tag}
						</Badge>
					))}
				</Group>
			)}
		</div>
	);
}
