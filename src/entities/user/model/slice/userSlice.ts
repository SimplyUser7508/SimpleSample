import { createEntityAdapter, createSlice } from "@reduxjs/toolkit/react";
import type { UserInterface } from "../types";
import { usersApi } from "../../api/usersApi";
import type { RootState } from "@app/providers/store/store";

const userAdapter = createEntityAdapter<UserInterface>();

const initialState = userAdapter.getInitialState();

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addMatcher(
            usersApi.endpoints.getUser.matchFulfilled,
            (state, { payload }) => {
                userAdapter.setAll(state, [payload]);
            }
        );
    },
});

export default userSlice.reducer;

export const userSelectors =
    userAdapter.getSelectors<RootState>((state) => state.user);
