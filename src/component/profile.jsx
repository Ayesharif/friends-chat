import React, { useEffect, useState } from 'react';
import { 
  MessageCircle, User, Users, UserPlus, Check, Bell, Settings, 
  LogOut, Home, ArrowLeft, MapPin, Calendar, Mail, Phone, 
  Globe, Briefcase, Heart, Camera, MoreHorizontal, Edit,
  UserMinus
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getFriends, getprofile } from '../features/userAction';

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
 const { data, loading, friends}=useSelector((state)=>state.user)
 const { currentUser, }=useSelector((state)=>state.auth)
console.log(data);
console.log(friends.includes(data._id));

  const { id } = useParams();
  
  console.log(id);
    useEffect(()=>{
    dispatch(getprofile(id))
    dispatch(getFriends())
},[id,dispatch, getprofile, getFriends])

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('posts');
  const [isFriend, setIsFriend] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [removeFriend, setRemoveFriend] = useState(false);


  

console.log(friends.includes(data._id));


  const handleAddFriend = () => {
    setRequestSent(true);
  };

  const handleMessage = () => {
    navigate('/chat');
  };
console.log(friends);

const isMyProfile = data._id === currentUser._id;       // visiting my own profile
const isMyFriend = friends.some(f => f._id === data._id); // checking friend list
const isNotMeAndNotFriend = !isMyProfile && !isMyFriend;
  return (
    <div className="min-h-screen bg-gray-100">
   
      <div className="max-w-5xl mx-auto pb-8">
        {/* Cover Photo & Profile Picture */}
        <div className="bg-white rounded-b-xl shadow-sm ">
          {/* Cover Photo */}
          <div className={`h-48 sm:h-64 ${
                data?.coverImage?.image
                  ? "bg-cover bg-center bg"
                  : "bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500"
              }`}
             style={
                data?.coverImage?.image? { backgroundImage: `url(${data.coverImage.image})` } : {}
              }
            >
          
          </div>

          {/* Profile Info Section */}
          <div className="px-4 sm:px-8 pb-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-16 sm:-mt-20 mb-4">
              {/* Profile Picture */}
              <div className="relative mb-4 sm:mb-0 ">
{data?.profileImage?.image?  (
   <img
    src={data.profileImage.image}
    alt="Profile"
    className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
  />
)
:
(                <div className={`w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-5xl border-4 border-white shadow-xl`}>
                  { data?.fullName?.[0]}
                </div>
              )}

              </div>

              {/* Name and Stats */}
              <div className="flex-1 sm:ml-6 text-center sm:text-left sm:mt-20">
                <h1 className="text-3xl font-bold text-gray-800">{data.fullName}</h1>
                <p className="text-gray-600 mt-1">{data.bio}</p>
                <div className="flex items-center justify-center sm:justify-start space-x-6 mt-3 text-sm text-gray-600">
                  
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mt-4 sm:mt-0">
                <div>
  {/* 1️⃣ My own profile → show EDIT PROFILE */}
  {isMyProfile && (
    <button
      onClick={() => navigate('/editprofile')}
      className="px-6 py-2 rounded-lg font-semibold transition bg-blue-600 text-white hover:bg-blue-700 flex items-center space-x-2"
    >
      <UserPlus className="w-5 h-5" />
      <span>Edit Profile</span>
    </button>
  )}

  {/* 2️⃣ Someone who is already my friend → don't show any button */}
  {isMyFriend && (
    <>
     <button

      className={`px-6 py-2 rounded-lg font-semibold transition flex items-center space-x-2
         bg-blue-600 text-white hover:bg-blue-700
      `}
    >
      {removeFriend ? (
        <>
          <UserPlus className="w-5 h-5" />
          <span>Add Friend</span>
        </>
      ) : (
        <>
          <UserMinus className="w-5 h-5" />
          <span>Remove Friend</span>
        </>
      )}
    </button>
    </>
  )}

  {/* 3️⃣ Not me + Not friend → show ADD FRIEND */}
  {isNotMeAndNotFriend && (
    <button
      onClick={handleAddFriend}
      disabled={requestSent}
      className={`px-6 py-2 rounded-lg font-semibold transition flex items-center space-x-2 ${
        requestSent
          ? 'bg-gray-200 text-gray-600 cursor-not-allowed'
          : 'bg-blue-600 text-white hover:bg-blue-700'
      }`}
    >
      {requestSent ? (
        <>
          <Check className="w-5 h-5" />
          <span>Request Sent</span>
        </>
      ) : (
        <>
          <UserPlus className="w-5 h-5" />
          <span>Add Friend</span>
        </>
      )}
    </button>
  )}
</div>

{   isMyFriend  &&             <button
                  onClick={handleMessage}
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Message</span>
                </button>}
                <button className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>


        </div>

        {/* Profile Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6 px-4 sm:px-0">
       
          <div className="lg:col-span-1 space-y-6">
            
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">About</h2>
              <div className="space-y-3">

                <div className="flex items-center space-x-3 text-gray-700">
                  <MapPin className="w-5 h-5 text-gray-500" />
                  <span className="text-sm">{`${data.city} ${data.country}`}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <Mail className="w-5 h-5 text-gray-500" />
                  <span className="text-sm">{data.email}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <Phone className="w-5 h-5 text-gray-500" />
                  <span className="text-sm">{data.phone}</span>
                </div>

                <div className="flex items-center space-x-3 text-gray-700">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <span className="text-sm">{data?.createdAt?.split('T')[0]}</span>
                </div>
              </div>
            </div>


            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">Friends</h2>
                <span className="text-sm text-gray-600">{data?.friends?.length} friends</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {data?.friends?.map((friend) => (
                  <div key={friend._id} 
                   onClick={()=> navigate(`/profile/${friend._id}`)}
                  className="text-center">
                    <div className="relative inline-block">
                      {
                        friend?.profileImage?.image?(
                             <img
    src={friend.profileImage.image}
    alt="Profile"
    className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
  />
                        ):
(                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-semibold">
                        {friend.fullName[0]}
                      </div>)}
                     
                    </div>
                    <p className="text-xs text-gray-700 mt-1 truncate">{friend.fullName}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium text-sm">
                See All Friends
              </button>
            </div>


            {/* <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">Photos</h2>
                <span className="text-sm text-gray-600">{profileUser.photos} photos</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {photos.map((photo) => (
                  <div key={photo.id} className={`${photo.color} aspect-square rounded-lg cursor-pointer hover:opacity-80 transition`}></div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium text-sm">
                See All Photos
              </button>
            </div> */}
          </div>


          {/* <div className="lg:col-span-2">
            
            <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('posts')}
                  className={`flex-1 py-3 px-4 font-semibold transition ${
                    activeTab === 'posts'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Posts
                </button>
                <button
                  onClick={() => setActiveTab('about')}
                  className={`flex-1 py-3 px-4 font-semibold transition ${
                    activeTab === 'about'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  About
                </button>
                <button
                  onClick={() => setActiveTab('photos')}
                  className={`flex-1 py-3 px-4 font-semibold transition ${
                    activeTab === 'photos'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Photos
                </button>
              </div>
            </div>

            {activeTab === 'posts' && (
              <div className="space-y-6">
                {posts.map((post) => (
                  <div key={post.id} className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-12 h-12 ${profileUser.coverImage} rounded-full flex items-center justify-center text-white font-semibold`}>
                        {profileUser.avatar}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{profileUser.name}</h3>
                        <p className="text-sm text-gray-500">{post.timestamp}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">{post.content}</p>
                    <div className="flex items-center space-x-6 pt-4 border-t border-gray-200 text-gray-600">
                      <button className="flex items-center space-x-2 hover:text-blue-600 transition">
                        <Heart className="w-5 h-5" />
                        <span className="text-sm">{post.likes} Likes</span>
                      </button>
                      <button className="flex items-center space-x-2 hover:text-blue-600 transition">
                        <MessageCircle className="w-5 h-5" />
                        <span className="text-sm">{post.comments} Comments</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'about' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">About {profileUser.name}</h2>
                <p className="text-gray-700 mb-6">{profileUser.bio}</p>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Work</h3>
                    <p className="text-gray-600">{profileUser.work}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Location</h3>
                    <p className="text-gray-600">{profileUser.location}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Contact</h3>
                    <p className="text-gray-600">{profileUser.email}</p>
                    <p className="text-gray-600">{profileUser.phone}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'photos' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Photos</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {photos.map((photo) => (
                    <div key={photo.id} className={`${photo.color} aspect-square rounded-lg cursor-pointer hover:opacity-80 transition`}></div>
                  ))}
                </div>
              </div>
            )}
          </div> */}
        </div>
      </div>
    </div>
  );
}