import { useEffect, useState } from 'react';
import { onValue, ref } from 'firebase/database';
import { database } from '../firebase';

const normalizeTodos = (todosFromFirebase) =>
	todosFromFirebase
		? Object.entries(todosFromFirebase).map(([id, todo]) => ({
				id,
				...todo,
			}))
		: [];

export const useGetTodos = () => {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState('');

	useEffect(() => {
		const todosDbRef = ref(database, 'todos');

		return onValue(
			todosDbRef,
			(snapshot) => {
				setTodos(normalizeTodos(snapshot.val()));
				setError('');
				setIsLoading(false);
			},
			() => {
				setError('Не удалось загрузить список дел');
				setIsLoading(false);
			},
		);
	}, []);

	return { todos, isLoading, error };
};
