import { createSlice, createEntityAdapter } from '@reduxjs/toolkit'
import type { PostInterface } from '../types'
import type { RootState } from '@app/providers/store/store'
import { postsApi } from '../../api/postsApi'

const postsAdapter = createEntityAdapter<PostInterface>({
  sortComparer: (a, b) => b.id - a.id
})
const initialState = postsAdapter.getInitialState()

const postSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: postsAdapter.addOne,
    updatePost: postsAdapter.updateOne,
    removePost: postsAdapter.removeOne,
    setPosts: postsAdapter.setAll,
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      postsApi.endpoints.getPosts.matchFulfilled,
      (state, { payload }) => {
        postsAdapter.setAll(state, payload)
      }
    )
  }
})

export default postSlice.reducer

export const postSelectors =
  postsAdapter.getSelectors<RootState>((state) => state.posts);
