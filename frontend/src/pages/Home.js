import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Feed from './Feed';

const Home = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-indigo-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v6a2 2 0 01-2 2H8a2 2 0 01-2-2v-6" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Student Portal</h1>
                <p className="text-sm text-gray-500">Welcome, {user?.name} ({user?.school}, Grade {user?.grade})</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/profile" className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors">Profile</Link>
              <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded-xl font-medium hover:bg-red-600 transition-colors">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Feed */}
      <main className="max-w-4xl mx-auto py-8 px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
            Your Student Feed
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See posts and stories from classmates and teachers across {user?.school}
          </p>
        </div>
        
        {/* Feed Component */}
        <Feed />
      </main>

      {/* Stories Section */}
      <section className="bg-white/50 backdrop-blur-sm py-12 mt-12">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Today's Stories</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Placeholder story cards */}
            <div className="group bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl p-8 text-white shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500 cursor-pointer">
              <div className="w-20 h-20 bg-white/20 rounded-2xl mb-4 flex items-center justify-center mx-auto group-hover:rotate-6 transition-transform">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm3 2h6v4H7V5zm0 5v6h6v-6H7z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="text-2xl font-bold mb-2 text-center">Class Updates</h4>
              <p className="opacity-90 text-center">Homework & announcements</p>
            </div>
            <div className="group bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl p-8 text-white shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500 cursor-pointer">
              <div className="w-20 h-20 bg-white/20 rounded-2xl mb-4 flex items-center justify-center mx-auto group-hover:rotate-6 transition-transform">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="text-2xl font-bold mb-2 text-center">Student Stories</h4>
              <p className="opacity-90 text-center">Daily highlights from peers</p>
            </div>
            <div className="group bg-gradient-to-br from-orange-400 to-red-500 rounded-3xl p-8 text-white shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500 cursor-pointer">
              <div className="w-20 h-20 bg-white/20 rounded-2xl mb-4 flex items-center justify-center mx-auto group-hover:rotate-6 transition-transform">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-2xl font-bold mb-2 text-center">Events</h4>
              <p className="opacity-90 text-center">School events & achievements</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
