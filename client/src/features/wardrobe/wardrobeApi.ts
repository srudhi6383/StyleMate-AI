import { baseApi } from "../../services/baseApi";

import type {
  WardrobeQuery,
  WardrobeResponse,
  ClothingResponse,
  DeleteClothingResponse,
  UpdateClothingRequest,
  FavoriteRequest,
  WardrobeStatsResponse,
} from "../../types/wardrobe.types";

export const wardrobeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    getWardrobe: builder.query<
      WardrobeResponse,
      WardrobeQuery
    >({
      query: (params) => ({
        url: "/wardrobe",
        params,
      }),

      providesTags: ["Wardrobe"],
    }),

    getClothing: builder.query<
      ClothingResponse,
      string
    >({
      query: (id) => `/wardrobe/${id}`,

      providesTags: ["Wardrobe"],
    }),

    addClothing: builder.mutation<
      ClothingResponse,
      FormData
    >({
      query: (data) => ({
        url: "/wardrobe",
        method: "POST",
        body: data,
      }),

      invalidatesTags: ["Wardrobe"],
    }),

    updateClothing: builder.mutation<
      ClothingResponse,
      UpdateClothingRequest
    >({
      query: ({ id, data }) => ({
        url: `/wardrobe/${id}`,
        method: "PATCH",
        body: data,
      }),

      invalidatesTags: ["Wardrobe"],
    }),

    deleteClothing: builder.mutation<
      DeleteClothingResponse,
      string
    >({
      query: (id) => ({
        url: `/wardrobe/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: ["Wardrobe"],
    }),

    updateFavorite: builder.mutation<
      ClothingResponse,
      FavoriteRequest
    >({
      query: ({ id, isFavorite }) => ({
        url: `/wardrobe/${id}/favorite`,
        method: "PATCH",
        body: { isFavorite },
      }),

      invalidatesTags: ["Wardrobe"],
    }),

    markAsWorn: builder.mutation<
      ClothingResponse,
      string
    >({
      query: (id) => ({
        url: `/wardrobe/${id}/wear`,
        method: "POST",
      }),

      invalidatesTags: ["Wardrobe"],
    }),

    getWardrobeStats: builder.query<
      WardrobeStatsResponse,
      void
    >({
      query: () => "/wardrobe/stats",

      providesTags: ["Wardrobe"],
    }),

  }),
});

export const {
  useGetWardrobeQuery,
  useGetClothingQuery,
  useAddClothingMutation,
  useUpdateClothingMutation,
  useDeleteClothingMutation,
  useUpdateFavoriteMutation,
  useMarkAsWornMutation,
  useGetWardrobeStatsQuery,
} = wardrobeApi;