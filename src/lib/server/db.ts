export type Todo = {
    id: number;
    title: string;
    done: boolean;
}

const todos: Todo[] = [
    { id: 1, title: 'Learn Svelte', done: false },
    { id: 2, title: 'Build a Svelte app', done: false },
    { id: 3, title: 'Deploy the app', done: false }
];

export function getTodos(): Todo[] {
    return todos;
}