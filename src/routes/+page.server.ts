import { fail } from '@sveltejs/kit';
import { addTodo, getTodos, toggleTodo } from '$lib/server/db';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
    return {
        todos: getTodos()
    };
};

export const actions: Actions = {
    add: async ({ request }) => {
        const formData = await request.formData();
        const title = formData.get("title")?.toString().trim();

        // バリデーション失敗はfail()で返す。formプロパティとしてページに渡る
        if (!title) {
            return fail(400, { error: "Title is required" });
        }

        addTodo(title);
        return { success: true };
    },

    toggle: async ({ request }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));

        toggleTodo(id);
        return { success: true };
    }
}