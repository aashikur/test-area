'use client';

import { useParams, useRouter } from 'next/navigation';
import { useGetCourseByIdQuery, useGetModulesByCourseQuery } from '../../../lib/redux/api';
import Link from 'next/link';

export default function CourseDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;

  // 1. Fetch Course Data
  const { data: courseData, isLoading: courseLoading } = useGetCourseByIdQuery(courseId);
  
  // 2. Fetch Modules for this Course
  const { data: modulesData, isLoading: modulesLoading } = useGetModulesByCourseQuery(courseId);

  const course = courseData?.data;
  const modules = modulesData?.data || [];

  if (courseLoading) return <div className="p-10 text-center animate-pulse">Loading course details...</div>;
  if (!course) return <div className="p-10 text-center text-red-500">Course not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Navigation */}
        <button onClick={() => router.back()} className="text-blue-600 font-medium mb-6 hover:underline">
          &larr; Back to Dashboard
        </button>

        {/* Course Header */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border mb-8">
          <span className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full mb-4">
             {course.is_published ? '🟢 Published' : '📁 Draft'}
          </span>
          <h1 className="text-4xl font-black text-gray-900 mb-4">{course.title}</h1>
          <p className="text-gray-600 text-lg mb-6">{course.short_description}</p>
          
          <div className="flex gap-4">
            <div className="bg-gray-100 px-4 py-2 rounded-lg">
              <span className="text-sm text-gray-500 block">Price</span>
              <span className="font-bold text-gray-900">৳{course.offered_price || course.price}</span>
            </div>
            {/* Add more stats if needed from your API response */}
          </div>
        </div>

        {/* Course Modules */}
        <h2 className="text-2xl font-bold mb-4">Curriculum Modules</h2>
        
        {modulesLoading ? (
           <div className="animate-pulse h-20 bg-gray-200 rounded-xl mb-4"></div>
        ) : modules.length === 0 ? (
          <div className="bg-white p-6 rounded-xl border text-center text-gray-500">
            No modules created for this course yet.
          </div>
        ) : (
          <div className="space-y-4">
            {modules.map((mod: any, index: number) => (
              <div key={mod._id} className="bg-white p-6 rounded-xl border shadow-sm flex justify-between items-center">
                <div>
                  <span className="text-sm font-bold text-blue-600 block mb-1">Module {index + 1}</span>
                  <h3 className="text-xl font-bold text-gray-900">{mod.title}</h3>
                </div>
                <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition">
                  View Lessons
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}