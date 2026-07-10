'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLoginUserMutation } from '../../lib/redux/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@gmail.com'); // Using your postman test email
  const [password, setPassword] = useState('Admin@018');
  
  // RTK Query provides the trigger function (loginUser) and the state (isLoading)
  const [loginUser, { isLoading, error }] = useLoginUserMutation();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // .unwrap() extracts the raw payload or throws an error if the request fails
      const response = await loginUser({ email, password }).unwrap();
      
      // Based on your Postman test script, the token is at response.data.token
      const token = response?.data?.token;
      
      if (token) {
        // Save token to localStorage (Our api.ts is already configured to read this!)
        localStorage.setItem('access_key', token);
        
        // Redirect to the homepage/dashboard
        router.push('/');
      }
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Sign In
        </h2>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-800 border-gray-300"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-800 border-gray-300"
              required
            />
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center">
              Invalid credentials or server error.
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}