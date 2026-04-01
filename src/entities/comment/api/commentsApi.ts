import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";
import type { CommentInterface } from "../model/types";

export const commentsApi = createApi({
    reducerPath: 'commentsApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://jsonplaceholder.typicode.com/'
    }),
    tagTypes: ['Comments'],
    endpoints: (builder) => ({
        getComments: builder.query<CommentInterface[], number>({
            query: (postId) => `posts/${postId}/comments`,
            providesTags: (result) =>
                result
                    ? result.map(({ id }) => ({ type: 'Comments', id })) : [],
        }),
    }),
});

export const { useGetCommentsQuery } = commentsApi;
