import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/Auth';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const { authUser, updateProfile } = useContext(AuthContext);
  const [fullName, setFullName] = useState(authUser?.fullName || '');
  const [bio, setBio] = useState(authUser?.bio || '');
  const [profilePic, setProfilePic] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ fullName, bio, profilePic });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 mb-6 flex justify-between items-center">
          <h1 className="text-white text-2xl font-bold">Profile Settings</h1>
          <Link
            to="/"
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Back to Chat
          </Link>
        </div>

        {/* Profile Form */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Picture */}
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  {profilePic || authUser?.profilePic ? (
                    <img
                      src={profilePic || authUser?.profilePic}
                      alt="Profile"
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-white text-4xl">
                      {authUser?.fullName?.charAt(0)?.toUpperCase() || '?'}
                    </span>
                  )}
                </div>
                <label className="absolute bottom-0 right-0 bg-purple-500 hover:bg-purple-600 text-white p-2 rounded-full cursor-pointer transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  📷
                </label>
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-white font-medium mb-2">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none text-white placeholder-white/70"
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-white font-medium mb-2">Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                className="w-full p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none text-white placeholder-white/70 resize-none"
                placeholder="Tell us about yourself..."
                required
              />
            </div>

            {/* Email (Read Only) */}
            <div>
              <label className="block text-white font-medium mb-2">Email</label>
              <input
                type="email"
                value={authUser?.email || ''}
                readOnly
                className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white/70 cursor-not-allowed"
              />
            </div>

            {/* Update Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-medium text-white hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;