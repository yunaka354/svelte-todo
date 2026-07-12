<script lang="ts">
    type Todo = {
        id: number;
        title: string;
        done: boolean;
    }

    const todos = $state<Todo[]>([
        { id: 1, title: 'Learn Svelte', done: false },
        { id: 2, title: 'Build a Svelte app', done: false },
        { id: 3, title: 'Deploy the app', done: false }
    ]);

    let newTitle = $state<string>('');
    let nextId = $state<number>(todos.length + 1);

    const remaining = $derived(todos.filter(todo => !todo.done).length);

    function addTodo(event: SubmitEvent) {
        event.preventDefault();
        const title = newTitle.trim()
        if (!title) return;

        todos.push({ id: nextId, title, done: false });
        nextId++;
        newTitle = '';
    }
</script>

<h1>Todo List</h1>

<form onsubmit={addTodo}>
    <input type="text" bind:value={newTitle} placeholder="What needs to be done?" />
    <button type="submit">Add</button>
</form>

<p>{remaining} item(s) left</p>

<ul>
    {#each todos as todo (todo.id)}
        <li class:done={todo.done}>
            <label>
                <input type="checkbox" bind:checked={todo.done} />
                {todo.title}
            </label>
        </li>
    {/each}
</ul>
<style>
	h1 {
		font-size: 1.5rem;
	}

	ul {
		list-style: none;
		padding: 0;
	}

	li {
		padding: 0.5rem 0;
		border-bottom: 1px solid #e0e0e0;
	}

	li.done {
		text-decoration: line-through;
		color: #999;
    }

	form {
		display: flex;
		gap: 0.5rem;
	}
</style>