import { useState } from 'react';
import { ref, update } from 'firebase/database';
import { database } from '../firebase';

export const usePutTodo = () => {
	const [isUpdating, setIsUpdating] = useState(false);

	const putTodo = (todo) => {
		setIsUpdating(true);

		const { id, title, completed } = todo;

		return update(ref(database, `todos/${id}`), { title, completed })
			.then(() => todo)
			.finally(() => setIsUpdating(false));
	};

	return { putTodo, isUpdating };
};
