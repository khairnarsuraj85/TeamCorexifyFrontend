import React from 'react';
import { Link } from 'react-router-dom';
import { TriangleAlert } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-md w-full">
        <div className="mb-8">
          <TriangleAlert className="mx-auto h-24 w-24 text-purple-500 animate-pulse" />
        </div>
        <h1 className="text-6xl font-extrabold text-white mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-gray-300 mb-6">Page Not Found</h2>
        <p className="text-lg text-gray-400 mb-10">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-block bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-105"
        >
          Go Back to Homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;