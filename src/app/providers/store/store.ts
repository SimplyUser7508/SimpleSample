import { configureStore } from '@reduxjs/toolkit';
import { postsApi } from '@entities/post/api/postsApi';
import postSlice from '@entities/post/model/slice/postSlice';
import { commentsApi } from '@entities/comment/api/commentsApi';
import { albumsApi } from '@entities/album/api/albumsApi';
import userSlice from '@entities/user/model/slice/userSlice';
import { usersApi } from '@entities/user/api/usersApi';
import { todosApi } from '@entities/todo/api/todosApi';
import { photosApi } from '@entities/photo/api/photosApi';

export const store = configureStore({
  reducer: {
    [postsApi.reducerPath]: postsApi.reducer,
    [commentsApi.reducerPath]: commentsApi.reducer,
    [albumsApi.reducerPath]: albumsApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer,
    [todosApi.reducerPath]: todosApi.reducer,
    [photosApi.reducerPath]: photosApi.reducer,
    
    posts: postSlice,
    user: userSlice
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      postsApi.middleware,
      commentsApi.middleware,
      albumsApi.middleware,
      usersApi.middleware,
      todosApi.middleware,
      photosApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
