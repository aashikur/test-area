'use client';
import Link from 'next/link';
import { rlsApi, useGetCoursesQuery, useGetMeQuery } from '../lib/redux/api';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { data, error, isLoading } = useGetCoursesQuery({ page: 1, limit: 10 });

  console.log('data', data?.data?.result);
  // return null;

  const router = useRouter();
  const dispatch = useDispatch(); // <-- Initialize dispatch
  // Fetch courses
  const { data: coursesData, isLoading: coursesLoading } = useGetCoursesQuery({ page: 1, limit: 10 });

  // Fetch current user (will fail silently if no token is in localStorage)
  const { data: userData, refetch: refetchUser } = useGetMeQuery(undefined, {
    // Only run this query if we think we have a token
    skip: typeof window !== 'undefined' ? !localStorage.getItem('access_key') : true,
  });

  const handleLogout = () => {
    localStorage.removeItem('access_key');
    dispatch(rlsApi.util.resetApiState());
    // refetchUser(); // Tell RTK Query to update the state

    window.location.reload();
    // router.refresh();

  };
  const user = userData?.data; // Extract user object based on your API structure
  return (
    <div className="min-h-screen p-8 max-w-5xl mx-auto">
      <header className="mb-12 border-b pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-blue-600">RLS LMS</h1>
          <p className="text-gray-500 mt-1">Hackathon Dashboard Mode</p>
        </div>

        {/* DYNAMIC AUTH UI */}
        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-bold text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-50 text-red-600 px-4 py-2 rounded-md font-medium text-sm hover:bg-red-100 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-black text-white px-6 py-2 rounded-md font-medium text-sm hover:opacity-90 transition"
            >
              Login
            </Link>
          )}
        </div>
      </header>


      <main>
        <h2 className="text-2xl font-bold mb-6">Explore Live Courses</h2>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-40 bg-gray-200 rounded-xl animate-pulse" />
            ))}
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl">
            <p className="font-semibold">Failed to fetch api/v1/courses.</p>
            <p className="text-sm mt-1">Check if your local backend is running on port 5001!</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data?.data?.result?.map((course: any) => (
            <div key={course._id} className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition">
              <span className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-2.5 py-1 rounded-full mb-3">
                {course.is_published ? '🟢 Live' : '📁 Draft'}
              </span>
              <h3 className="text-xl font-bold">{course.title}</h3>
              <p className="text-gray-600 mt-2 text-sm line-clamp-2">{course.short_description}</p>

              <div className="mt-5 pt-4 border-t flex justify-between items-center">
                <div>
                  <span className="text-xs text-gray-400 block line-through">৳{course.price}</span>
                  <span className="text-lg font-extrabold text-green-600">৳{course.offered_price || course.price}</span>
                </div>
                {/* Inside the course mapping in app/page.tsx */}
                <Link
                  href={`/courses/${course._id}`}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                >
                  Manage Course
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
