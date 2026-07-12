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

let nextId = todos.length + 1;

export function getTodos(): Todo[] {
    return todos;
}

export function addTodo(title: string): Todo {
    const newTodo: Todo = {
        id: nextId++,
        title,
        done: false
    };
    todos.push(newTodo);
    return newTodo;
}

export function toggleTodo(id: number): void {
    const todo = todos.find(todo => todo.id === id);
    if (todo) {
        todo.done = !todo.done;
    }
}