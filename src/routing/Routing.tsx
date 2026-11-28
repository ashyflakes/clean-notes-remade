import { Route, Routes } from 'react-router';
import Landing from '../layout/Landing/Landing.tsx';
import LandingContent from '../pages/LandingContent/LandingContent.tsx';
import Notes from '../layout/Notes/Notes.tsx';
import NotesContent from '../pages/NotesContent/NotesContent.tsx';
import NotFound from '../layout/NotFound/NotFound.tsx';
import NotFoundContent from '../pages/NotFoundContent/NotFoundContent.tsx';

export default function Routing() {
	return (
		<Routes>
			<Route element={<Landing />}>
				<Route element={<LandingContent />} path="/" />
			</Route>
			<Route element={<Notes />}>
				<Route element={<NotesContent />} path="/notes" />
			</Route>
			<Route element={<NotFound />}>
				<Route element={<NotFoundContent />} path="*" />
			</Route>
		</Routes>
	);
}
