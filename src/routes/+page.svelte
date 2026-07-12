<script lang="ts">
    import { enhance } from '$app/forms';
    let { data, form } = $props();

    const remaining = $derived(data.todos.filter(todo => !todo.done).length);
</script>

<h1>Todo List</h1>

<form method="POST" action="?/add" use:enhance>
    <input type="text" name="title" placeholder="What needs to be done?" />
    <button type="submit">Add</button>
</form>

<p>{remaining} item(s) left</p>

<ul>
    {#each data.todos as todo (todo.id)}
        <li class:done={todo.done}>
            <form method="POST" action="?/toggle" use:enhance>
                <input type="hidden" name="id" value={todo.id}/>
                <button type="submit" class:checked={todo.done}>
                    {todo.done ? '☑' : '☐'} {todo.title}
                </button>
            </form>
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