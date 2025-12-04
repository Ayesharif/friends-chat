import React, { useEffect, useState } from 'react';
import { MessageCircle, Search, User, Users, UserPlus, Check, X, Bell, Settings, LogOut, Home, MoreHorizontal, Cross } from 'lucide-react';
import NavBar from './NavBar';
import { useDispatch, useSelector } from 'react-redux';
import { actionRequest, getAllUsers, getFriendRequests, sendFriendRequest } from '../features/userAction';
import { Navigate, useNavigate } from 'react-router-dom';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  const {friendsRequests,  sentRequests, users}=useSelector((state)=>state.user)
  console.log(sentRequests);

const dispatch= useDispatch()
const navigate= useNavigate()

useEffect(()=>{
dispatch(getAllUsers())
dispatch(getFriendRequests())
},[dispatch])


console.log(friendsRequests, users);


  // const [sentRequests, setSentRequests] = useState([]);

  const handleSendRequest = (userId) => {
    setSentRequests([...sentRequests, userId]);
  };

  // const filteredUsers = users.filter(user =>
  //   // user.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  // );

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search Friend Chat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Friend Requests */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden sticky top-20">
              <div className="p-4 bg-gradient-to-r from-blue-500 to-purple-500">
                <h2 className="text-lg font-bold text-white flex items-center justify-between">
                  <span>Friend Requests</span>
                  <span className="bg-white text-blue-600 text-xs font-bold px-2.5 py-1 rounded-full">
                    {friendsRequests.length}
                  </span>
                </h2>
              </div>

              <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
                {friendsRequests.map((request, key) => (
                  <div key={key} className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600  rounded-full flex items-center justify-center text-white font-bold text-lg`}>
                        {request.fullName[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 text-sm truncate">{request.fullName}</h3>
                        <p className="text-xs text-gray-500">{request.mutualFriends} mutual friends</p>
                        <p className="text-xs text-gray-400">{request.time}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                      onClick={()=> dispatch(actionRequest({friendId:request._id, action:"accept"}))}
                      className="flex-1 bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition text-xs font-semibold">
                        Confirm
                      </button>
                      <button 
                      onClick={()=> dispatch(actionRequest({friendId:request._id, action:"reject"}))}
                      className="flex-1 bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-300 transition text-xs font-semibold">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content - People You May Know (Facebook Style) */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">People You May Know</h1>
              <p className="text-gray-600">Connect with friends and expand your network</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {users && users.map((user) => (
                <div key={user._id}

                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden">
                  
                  <div
                                  onClick={()=>navigate(`/profile/${user._id}`)}
                  className={`h-32 bg-gradient-to-r from-blue-600 to-purple-600 relative cursor-pointer`}>
                    <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                      <div className="relative">
                        <div className={`w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl border-4 border-white shadow-lg`}>
                          {user.fullName[0]}
                        </div>
                        {user.status === 'online' && (
                          <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full border-3 border-white"></div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* User Info */}
                  <div className="pt-12 px-4 pb-4 text-center">
                    <h3 className="font-bold text-gray-800 text-lg mb-1">{user.fullName}</h3>
                    <p className="text-sm text-gray-500 mb-1">{`${user.city} ${user.country}`}</p>
                    <p className="text-xs text-gray-600 mb-4">
                      <span className="font-semibold">{user.friendCount}</span> mutual friends
                    </p>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <button
                        onClick={() => dispatch(sendFriendRequest({recieverId:user._id}))}
                        // disabled={sentRequests.includes(user._id)}
                        className={`flex-1 py-2 rounded-lg font-semibold transition cursor-pointer flex items-center justify-center space-x-1 text-sm ${
                          sentRequests.includes(user._id)
                            ? 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        {sentRequests.includes(user._id) ? (
                          <>
                            <X className="w-4 h-4" />
                            <span>Cancel</span>
                          </>
                        ) : (
                          <>
                            <UserPlus className="w-4 h-4" />
                            <span>Add Friend</span>
                          </>
                        )}
                      </button>
                      <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 cursor-pointer transition">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {users === 0 && (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No users found</h3>
                <p className="text-gray-500">Try searching with a different name</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}