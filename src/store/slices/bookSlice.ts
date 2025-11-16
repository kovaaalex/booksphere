import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { BestSellerResponse } from "@/types/books.types";
import { MAINURL } from "@const/url";

export const bookApi = createApi({
    reducerPath: 'bookApi',
    baseQuery: fetchBaseQuery({ baseUrl: `${MAINURL}/books/v3/lists` }),
    endpoints: (build) => ({
        getBooks: build.query<BestSellerResponse, string>({
            query: () => `overview.json?api-key=${import.meta.env.VITE_API_KEY}`,
        }),
  }),
});
export const { useGetBooksQuery } = bookApi;