import { baseApi } from "../../services/baseApi";

import type {
  AuthResponse,
  Preferences,
  UpdateProfileRequest,
} from "../../types/auth.types";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<AuthResponse, void>({
      query: () => "/users/profile",
      providesTags: ["Profile"],
    }),

    updateProfile: builder.mutation<
      AuthResponse,
      UpdateProfileRequest
    >({
      query: (data) => ({
        url: "/users/profile",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Profile", "Auth"],
    }),

    updatePreferences: builder.mutation<
      AuthResponse,
      Preferences
    >({
      query: (data) => ({
        url: "/users/preferences",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Profile", "Auth"],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useUpdatePreferencesMutation,
} = userApi;