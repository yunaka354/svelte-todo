<script lang="ts">
    import { enhance } from '$app/forms';
    import TodoItem from '$lib/components/TodoItem.svelte';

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
        <TodoItem {todo} />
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
</style>