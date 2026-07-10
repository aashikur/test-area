import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const rlsApi = createApi({
  reducerPath: 'rlsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5001/api/v1',
    prepareHeaders: (headers) => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('access_key') : null;
      if (token) {
        headers.set('authorization', token);
      }
      return headers;
    },
  }),
  tagTypes: ['User', 'Course', 'Lesson'],


  endpoints: (builder) => ({

    loginUser: builder.mutation({
      query: (credentials) => ({
        url: '/user/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['User'],
    }),
    getCourses: builder.query({
      query: (params) => ({
        url: '/courses',
        params,
      }),
      providesTags: ['Course'],
    }),
    getMe: builder.query({
      query: () => '/user/me',
      providesTags: ['User'],
    }),





    // QUERY: Get Single Course
    getCourseById: builder.query({
      query: (id) => `/courses/${id}`,
      providesTags: ['Course'],
    }),

    // QUERY: Get Modules by Course ID
    getModulesByCourse: builder.query({
      query: (courseId) => `/modules/all/${courseId}`,
    }),

    // QUERY: Get Lessons by Module ID
    getLessonsByModule: builder.query({
      query: (moduleId) => `/lessons/all/${moduleId}`,
    }),


    // MUTATION: Analyze Ticket (External API)
    analyzeTicket: builder.mutation({
      query: (ticketData) => ({
        url: 'https://sust.anamulhaque.me/analyze-ticket', // Overriding the base URL for this specific call
        method: 'POST',
        body: ticketData,
      }),
    }),



  }),
});


// ---------------------------------------------





export const {
  useLoginUserMutation,
  useGetCoursesQuery,
  useGetMeQuery,


  useGetCourseByIdQuery,
  useGetModulesByCourseQuery,
  useGetLessonsByModuleQuery,

  useAnalyzeTicketMutation,
} = rlsApi;
