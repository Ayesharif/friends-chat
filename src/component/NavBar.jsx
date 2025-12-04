import { Bell, Home, LogOut, MessageCircle, Search, Settings, User, Users } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { checkUser, logout } from '../features/authAction'
import Loader from './loader'



export default function NavBar() {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
   const [searchQuery, setSearchQuery] = useState('');
const navigate= useNavigate()
const dispatch= useDispatch()
 const {IsLogin, currentUser, loading}=useSelector((state)=>state.auth)
useEffect(()=>{
// dispatch(checkUser())
},[dispatch])

useEffect(()=>{
  if(IsLogin==false){
navigate('/login')
    
  }
},[IsLogin])

const handleLogout=(e)=>{
e.preventDefault()
dispatch(logout())
}

  return (

<nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">

  {loading&& <Loader/> }
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2"
            onClick={()=> navigate('/')}
            >
              <MessageCircle className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hidden sm:block">
                Friend Chat
              </span>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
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

            {/* Navigation Icons */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
              onClick={()=> navigate('/home')}
              className="p-2 hover:bg-gray-100 rounded-full transition relative">
                <Home className="w-6 h-6 text-blue-600" />
              </button>
              
              {/* <button className="p-2 hover:bg-gray-100 rounded-full transition relative">
                <Users className="w-6 h-6 text-gray-700" />
                {currentUser.requestsCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                    {currentUser.requestsCount}
                  </span>
                )}
              </button> */}

              <button
              onClick={()=>navigate('/chat')}
              className="p-2 hover:bg-gray-100 rounded-full transition relative">
                <MessageCircle className="w-6 h-6 text-gray-700" />
                <span className="absolute top-0 right-0 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  3
                </span>
              </button>

              {/* <button className="p-2 hover:bg-gray-100 rounded-full transition">
                <Bell className="w-6 h-6 text-gray-700" />
              </button> */}

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center space-x-2 p-1 hover:bg-gray-100 rounded-full transition"
                >
                  <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {currentUser.avatar}
                  </div>
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="font-semibold text-gray-800">{currentUser.fullName}</p>
                      <p className="text-sm text-gray-500">{currentUser.email}</p>
                    </div>
                    <button
                    onClick={()=> navigate(`/profile`)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3">
                      <User className="w-5 h-5 text-gray-600" />
                      <span>View Profile</span>
                    </button>
                    <button
                    onClick={()=> navigate(`/editprofile`)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3">
                      <User className="w-5 h-5 text-gray-600" />
                      <span>View Profile</span>
                    </button>
                    <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3">
                      <Settings className="w-5 h-5 text-gray-600" />
                      <span>Settings</span>
                    </button>
                    <div className="border-t border-gray-200 mt-2 pt-2">
                      <button
                      onClick={(e)=>handleLogout(e)}
                      className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3 text-red-600">
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
      

  )
}
