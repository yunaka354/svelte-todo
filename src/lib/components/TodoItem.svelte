<script lang="ts">
    import { enhance } from '$app/forms';

    type Props = {
        todo: {
            id: number;
            title: string;
            done: boolean;
        };
    };
    let { todo }: Props = $props();
</script>

<li class:done={todo.done}>
    <form method="POST" action="?/toggle" use:enhance>
        <input type="hidden" name="id" value={todo.id}/>
        <button type="submit" class:checked={todo.done}>
            {todo.done ? '☑' : '☐'} {todo.title}
        </button>
    </form>
</li>

<style>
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