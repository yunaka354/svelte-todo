<script lang="ts">
    type Todo = {
        id: number;
        title: string;
        done: boolean;
    }

    const todos: Todo[] = [
        { id: 1, title: 'Learn Svelte', done: false },
        { id: 2, title: 'Build a Svelte app', done: false },
        { id: 3, title: 'Deploy the app', done: false }
    ];
</script>

<h1>Todo List</h1>
<ul>
    {#each todos as todo (todo.id)}
        <li class:done={todo.done}>
            {todo.title}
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
</style>