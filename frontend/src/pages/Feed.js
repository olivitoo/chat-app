import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get('/api/posts');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/posts', { text: newPost });
      setNewPost('');
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="What's on your mind?"
            className="flex-1 p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows="3"
          />
          <button type="submit" className="bg-blue-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-600 whitespace-nowrap">
            Post
          </button>
        </form>
      </div>
      
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post._id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <img src={post.user.profileImg || '/default-avatar.jpg'} alt={post.user.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h3 className="font-bold text-gray-900">{post.user.name}</h3>
                  <p className="text-sm text-gray-500">{new Date(post.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              {post.text && <p className="text-lg text-gray-800 mb-4 whitespace-pre-wrap">{post.text}</p>}
              {post.image && (
                <img src={post.image} alt="Post" className="w-full rounded-xl mb-4 object-cover" />
              )}
              <div className="flex items-center gap-4 text-gray-500">
                <button className="flex items-center gap-2 hover:text-red-500">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                  0
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feed;

