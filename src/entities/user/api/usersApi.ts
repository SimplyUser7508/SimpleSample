import { createApi, fetchBaseQuery, type FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import type { UserInterface } from "../model/types";

export const usersApi = createApi({
    reducerPath: 'usersApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://jsonplaceholder.typicode.com/'
    }), 
    tagTypes: ['User'],
    endpoints: (builder) => ({
        getUser: builder.query<UserInterface, number>({
            async queryFn(arg, _api, _extra, baseQuery) {
                const params = arg;
                const userRes = await baseQuery(`users/${params}`);

                if ('error' in userRes) return { error: userRes.error as FetchBaseQueryError }

                const user = (userRes.data ?? '') as UserInterface;
                
                const userAvatar = `https://avatar.iran.liara.run/public/${user.id ?? 0}`;

                return { data: { ...user, avatarUrl: userAvatar } }
            },
            providesTags: (result, _err, userId) => 
                result ? [{ type: 'User', id: userId }] : []
        }),
    })
});

export const { useGetUserQuery } = usersApi;
