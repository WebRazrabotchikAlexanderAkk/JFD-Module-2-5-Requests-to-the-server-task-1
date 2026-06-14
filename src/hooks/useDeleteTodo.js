import { useState } from 'react';
import { ref, remove } from 'firebase/database';
import { database } from '../firebase';

export const useDeleteTodo = () => {
	const [isDeleting, setIsDeleting] = useState(false);

	const deleteTodo = (id) => {
		setIsDeleting(true);

		return remove(ref(database, `todos/${id}`)).finally(() =>
			setIsDeleting(false),
		);
	};

	return { deleteTodo, isDeleting };
};
