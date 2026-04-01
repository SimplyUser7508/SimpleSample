// ДЛЯ ТЗ (у меня фото не грузятся)
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { PhotoInterface } from "../model/type";

export const photosApi = createApi({
    reducerPath: 'photosApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://jsonplaceholder.typicode.com/'
    }), 
    tagTypes: ['Photo'],
    endpoints: (builder) => ({
        getPhotos: builder.query<PhotoInterface[], number>({
            query: (albumId) => `albums/${albumId}/photos`,
            providesTags: (result) => result ? 
                result.map(({ id }) => ({ type: 'Photo', id })) : []
        }),
    })
});

export const { useGetPhotosQuery } = photosApi;


// // ДЛЯ ДУШИ
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import type { PhotoInterface } from "../model/type";

// const ramdomPageId = Math.floor(Math.random() * 16) + 1;

// export const photosApi = createApi({
//     reducerPath: 'photosApi',
//     baseQuery: fetchBaseQuery({
//         baseUrl: 'https://picsum.photos/v2/list'
//     }), 
//     tagTypes: ['Photo'],
//     endpoints: (builder) => ({
//         getPhotos: builder.query<PhotoInterface[], number>({
//             query: () => `?page=${ramdomPageId}`,
//             providesTags: (result) => result ? 
//                 result.map(({ id }) => ({ type: 'Photo', id })) : []
//         }),
//     })
// });

// export const { useGetPhotosQuery } = photosApi;
