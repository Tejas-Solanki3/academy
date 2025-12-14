import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AxiosExample() {
    const [todos, setTodos] = useState([]);
    const [showTodos, setShowTodos] = useState(true); // Toggle state

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/todos')
            .then(response => {
                setTodos(response.data);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
            });
    }, []);

    return (
        <>
        <h2> Todos (Axios) </h2>
        <button onClick={() => setShowTodos(s => !s)}>
            {showTodos ? 'Hide' : 'Show'}
        </button>
        {showTodos && todos.slice(0,5).map(t => (
            <p key={t.id}> {t.title} </p>
        ))}
        </>
    )
}