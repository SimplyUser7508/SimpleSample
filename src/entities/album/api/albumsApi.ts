import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { AlbumInterface } from "../model/types";

export const albumsApi = createApi({
    reducerPath: 'albumsApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://jsonplaceholder.typicode.com/'
    }), 
    tagTypes: ['Albums'],
    endpoints: (builder) => ({
        getAlbums: builder.query<AlbumInterface[], number>({
            query: (userId) => `users/${userId}/albums`,
            providesTags: (result) => result ? 
                result.map(({ id }) => ({ type: 'Albums', id })) : []
        }),
    })
});

export const { useGetAlbumsQuery } = albumsApi;
