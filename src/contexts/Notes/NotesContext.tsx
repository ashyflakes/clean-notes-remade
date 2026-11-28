import {
	createContext,
	useCallback,
	use,
	useMemo,
	useState,
	type ReactNode,
} from 'react';

import type { Note } from '@/types/Note/Note.ts';
import { useLocalStorage } from '@/hooks/useLocalStorage/useLocalStorage.tsx';

type NotesContextValue = {
	notes: Note[];
	editingNote: Note | null;
	isDialogOpen: boolean;
	openCreate: () => void;
	openEdit: (id: string) => void;
	closeDialog: () => void;
	deleteNote: (id: string) => void;
	togglePin: (id: string) => void;
	searchQuery: string;
	setSearchQuery: (query: string) => void;

	saveNote: (
		title: string,
		content: string,
		tags: string[],
		formatting: Note['formatting'],
	) => void;
};

const sortNotes = (arr: Note[]): Note[] =>
	[...arr].sort((a, b) => Number(!!b.isPinned) - Number(!!a.isPinned));

const NotesContext = createContext<NotesContextValue | null>(null);

export function NotesProvider({ children }: { children: ReactNode }) {
	const [notes, setNotes] = useLocalStorage<Note[]>('CleanNotes', []);
	const [isDialogOpen, setDialogOpen] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [searchQuery, setSearchQuery] = useState('');

	// editingNote всегда выводится из notes — исключает рассинхрон
	const editingNote = useMemo(
		() =>
			editingId ? (notes.find(n => n.id === editingId) ?? null) : null,
		[editingId, notes],
	);

	const togglePin = useCallback(
		(id: string) =>
			setNotes(prev =>
				prev.map(n =>
					n.id === id ? { ...n, isPinned: !n.isPinned } : n,
				),
			),
		[setNotes],
	);

	const openCreate = useCallback(() => {
		setEditingId(null);
		setDialogOpen(true);
	}, []);

	const openEdit = useCallback((id: string) => {
		setEditingId(id);
		setDialogOpen(true);
	}, []);

	const closeDialog = useCallback(() => {
		setDialogOpen(false);
		setEditingId(null);
	}, []);

	// внутри saveNote
	const saveNote = useCallback(
		(
			title: string,
			content: string,
			tags: string[],
			formatting: Note['formatting'],
		) => {
			const now = new Date().toISOString();

			setNotes(prev => {
				if (editingId) {
					return prev.map(n =>
						n.id === editingId
							? {
									...n,
									title,
									content,
									tags,
									formatting,
									updatedAt: now,
								}
							: n,
					);
				}
				return [
					{
						id: crypto.randomUUID() ?? Date.now().toString(),
						title,
						content,
						tags,
						formatting,
						createdAt: now,
					},
					...prev,
				];
			});

			setDialogOpen(false);
			setEditingId(null);
		},
		[editingId, setNotes],
	);

	const deleteNote = useCallback(
		(id: string) =>
			setNotes(prev => {
				const target = prev.find(n => n.id === id);
				if (target?.isPinned) return prev; // закреплённую не удаляем
				return prev.filter(n => n.id !== id);
			}),
		[setNotes],
	);
	const filteredNotes = useMemo(() => {
		const q = searchQuery?.trim().toLowerCase();
		if (!q) return notes;

		return notes.filter(n => {
			const inTitle = n.title.toLowerCase().includes(q);
			const inContent = n.content.toLowerCase().includes(q);
			const inTags = n.tags.some(t => t.toLowerCase().includes(q));
			return inTitle || inContent || inTags;
		});
	}, [notes, searchQuery]);

	const sortedNotes = useMemo(
		() => sortNotes(filteredNotes),
		[filteredNotes],
	);

	const value = useMemo<NotesContextValue>(
		() => ({
			notes: sortedNotes,
			editingNote,
			isDialogOpen,
			openCreate,
			openEdit,
			closeDialog,
			saveNote,
			deleteNote,
			togglePin,
			searchQuery,
			setSearchQuery,
		}),
		[
			sortedNotes,
			searchQuery,
			editingNote,
			isDialogOpen,
			openCreate,
			openEdit,
			closeDialog,
			saveNote,
			deleteNote,
			togglePin,
		],
	);

	return <NotesContext value={value}>{children}</NotesContext>;
}

export function useNotes() {
	const ctx = use(NotesContext);
	if (!ctx) throw new Error('useNotes must be used within NotesProvider');
	return ctx;
}
