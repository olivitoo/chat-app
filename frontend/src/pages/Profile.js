import React, { useState } from 'react';

const Profile = () => {
  const [bio, setBio] = useState('');
  const [editing, setEditing] = useState(false);

  const handleUpdate = (e) => {
    e.preventDefault();
    // Update profile API call
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-500 to-indigo-600 p-8">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-purple-400 to-pink-400 p-8 text-white text-center">
          <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 overflow-hidden">
            <img src="/default-profile.jpg" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <h2 className="text-3xl font-bold">John Doe</h2>
        </div>
        <div className="p-8">
          {editing ? (
            <form onSubmit={handleUpdate}>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                rows="4"
                placeholder="Tell us about yourself..."
              />
              <div className="flex gap-3 mt-6">
                <button type="submit" className="flex-1 bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600">
                  Save
                </button>
                <button type="button" onClick={() => setEditing(false)} className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-400">
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 text-lg mb-6">{bio || 'No bio yet'}</p>
              <button 
                onClick={() => setEditing(true)}
                className="bg-purple-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-purple-600 transition duration-200"
              >
                Edit Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

