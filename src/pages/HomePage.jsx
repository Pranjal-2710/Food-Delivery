import React, { useContext } from 'react';
import { AuthContext } from '../context/Auth';

const HomePage = () => {
  const { authUser, onlineUsers, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-white text-2xl font-bold">Welcome, {authUser?.fullName}!</h1>
            <p className="text-white/70">Online users: {onlineUsers.length}</p>
          </div>
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Main Chat Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Users List */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
            <h2 className="text-white text-xl font-semibold mb-4">Online Users</h2>
            <div className="space-y-2">
              {onlineUsers.length > 0 ? (
                onlineUsers.map((userId, index) => (
                  <div
                    key={userId}
                    className="bg-white/10 p-3 rounded-lg flex items-center space-x-3"
                  >
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white">User {index + 1}</span>
                  </div>
                ))
              ) : (
                <p className="text-white/70">No users online</p>
              )}
            </div>
          </div>

          {/* Chat Area */}
          <div className="md:col-span-2 bg-white/10 backdrop-blur-md rounded-xl p-6">
            <h2 className="text-white text-xl font-semibold mb-4">Chat</h2>
            <div className="bg-white/5 rounded-lg h-full flex items-center justify-center">
              <p className="text-white/70">Chat functionality coming soon...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;