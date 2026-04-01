import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ToDoInterface } from "../model/type";

export const todosApi = createApi({
    reducerPath: 'todosApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://jsonplaceholder.typicode.com/'
    }),
    tagTypes: ['Todos'],
    endpoints: (builder) => ({
        getTodos: builder.query<ToDoInterface[], number>({
            query: (userId) => `users/${userId}/todos`,
            providesTags: (result) => result ? 
                result.map(({ id }) => ({ type: 'Todos', id })) : []
        })
    })
});

export const { useGetTodosQuery } = todosApi;
