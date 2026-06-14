import { useState } from 'react';
import { push, ref, set } from 'firebase/database';
import { database } from '../firebase';

export const usePostTodo = () => {
	const [isCreating, setIsCreating] = useState(false);

	const postTodo = (todo) => {
		setIsCreating(true);

		const newTodoRef = push(ref(database, 'todos'));

		return set(newTodoRef, todo)
			.then(() => ({
				id: newTodoRef.key,
				...todo,
			}))
			.finally(() => setIsCreating(false));
	};

	return { postTodo, isCreating };
};
