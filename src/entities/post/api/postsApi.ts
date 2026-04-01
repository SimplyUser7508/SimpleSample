import { createApi, fetchBaseQuery, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react'
import type { PostInterface } from '../model/types'

export interface UserApiResponse {
  id: number
  name: string
}

export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com/',
  }),
  tagTypes: ['Posts'],
  endpoints: (build) => ({
    getPosts: build.query<PostInterface[], { userId?: number } | void>({
      query: ({ userId } = {}) => `posts${userId ? `?userId=${userId}` : ''}`,
      transformResponse: async (posts: PostInterface[]) => {
        const usersRes = await fetch('https://jsonplaceholder.typicode.com/users');
        const usersData: UserApiResponse[] = await usersRes.json();

        return posts.map((post) => {  
          const user = usersData.find((u) => u.id === post.userId);
          return {
            ...post,
            userName: user?.name ?? 'Unknown',
            userAvatar: `https://avatar.iran.liara.run/public/${user?.id ?? 0}`,
          };
        });
      },
      providesTags: ['Posts'],
    }),
    getPost: build.query<PostInterface, number>({
      query: (postId) => `posts/${postId}`,
      transformResponse: async (post: PostInterface) => { 
        const usersRes = await fetch('https://jsonplaceholder.typicode.com/users');
        const usersData: UserApiResponse[] = await usersRes.json();
        const user = usersData.find((u) => u.id === post.userId);
        return { ...post, userName: user?.name ?? 'Unknown', userAvatar: `https://avatar.iran.liara.run/public/${user?.id ?? 0}` };
      },
      providesTags: ['Posts'],
    }),
    addPost: build.mutation<PostInterface, Partial<PostInterface>>({
      async queryFn(newPost, _api, _extra, baseQuery) {
        const res = await baseQuery({
          url: 'posts',
          method: 'POST',
          body: newPost,
        })
        if ('error' in res) return { error: res.error as FetchBaseQueryError }
        const post = res.data as PostInterface
        return {
          data: {
            ...post,
            userName: 'New User',
            userAvatar: `https://avatar.iran.liara.run/public/${post.userId}`,
          },
        }
      },
      invalidatesTags: [{ type: 'Posts', id: 'LIST' }],
    }),
    editPost: build.mutation<PostInterface, PostInterface>({
      query: (post) => ({
        url: `posts/${post.id}`,
        method: 'PUT',
        body: post,
      }),
      invalidatesTags: ['Posts'],
    }),
    deletePost: build.mutation<void, { id: number; userId: number }>({
      query: ({ id }) => ({
        url: `posts/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [],
      async onQueryStarted({ id, userId }, { dispatch, queryFulfilled }) {
        const patchResultAll = dispatch(
          postsApi.util.updateQueryData('getPosts', undefined, (draft) => {
            const index = draft.findIndex((post) => post.id === id);
            if (index !== -1) {
              draft.splice(index, 1);
            }
          })
        );
        const patchResultUser = dispatch(
          postsApi.util.updateQueryData('getPosts', { userId }, (draft) => {
            const index = draft.findIndex((post) => post.id === id);
            if (index !== -1) {
              draft.splice(index, 1);
            }
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResultAll.undo();
          patchResultUser.undo();
        }
      },
    }),
  }),
})

export const { 
  useGetPostsQuery, 
  useGetPostQuery,  
  useAddPostMutation, 
  useEditPostMutation, 
  useDeletePostMutation 
} = postsApi;
