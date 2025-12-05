import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteChat, fetchMessages, getContacts } from "../features/chatAction";
import { selectChat } from "../features/chatSlice";
import { getFriends } from "../features/userAction";
import { MessageCircle, PlusIcon, Search, Trash, Trash2Icon, TrashIcon, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ContactList({ setSelected, setShowContacts, setMyFriend }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { contacts, onlineUsers } = useSelector((state) => state.chat);
  const { friends } = useSelector((state) => state.user);
  useEffect(() => {
    dispatch(getContacts());
        dispatch(getFriends());
        console.log(contacts);
        
  }, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Sample friends data
//   const friends = [
//     { id: 1, name: 'Sarah Johnson', avatar: 'SJ', online: true },
//     { id: 2, name: 'Michael Chen', avatar: 'MC', online: true 09038614759},
//     { id: 3, name: 'Emma Davis', avatar: 'ED', online: false },
//     { id: 4, name: 'James Wilson', avatar: 'JW', online: true },
//     { id: 5, name: 'Olivia Martinez', avatar: 'OM', online: false },
//     { id: 6, name: 'David Kim', avatar: 'DK', online: true },
//     { id: 7, name: 'Sophia Anderson', avatar: 'SA', online: false },
//     { id: 8, name: 'Robert Brown', avatar: 'RB', online: true }
//   ];

  // Filter friends based on search
  const filteredFriends = friends.filter(friend =>
    friend?.fullName?.toLowerCase().includes(searchQuery?.toLowerCase())
  );

  const handleMessage = (friendName) => {
    alert(`Opening chat with ${friendName}`);
    setIsModalOpen(false);
  };
  return (
    <div className="h-full border-r border-gray-200 bg-white">
      <div className=" flex  justify-between  items-center p-2 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-purple-500">
        <p className="text-xl font-bold text-white">INBOX</p>
      
       <button
        onClick={() => setIsModalOpen(true)}
        className="bg-white text-blue-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center space-x-2"
      >
        <PlusIcon className="w-5 h-5" />
        <span>Chat</span>
      </button>
      </div>


      <div className="flex flex-col">
        {contacts.map((c, index) => (
          <div
            key={index}
            className="flex items-center relative p-2 border-b border-gray-100 cursor-pointer hover:bg-blue-50 transition-colors"
        >

<div  className="flex"
    onClick={() => {
              dispatch(selectChat({ otherId: c.user._id}));
              dispatch(fetchMessages({ otherId: c.user._id}));
              setSelected(true);
              setShowContacts(false);
            }}
>

<div className="relative">

            {
              c?.user?.profileImage? (
                <img
                src={c.user.profileImage}
                className="w-16 h-16 rounded-full object-cover shadow-sm"
                />
              ) : (
                <div className="w-12 h-12  bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {`${c?.user?.fullName[0]}`}
                          </div>
            )
          }
          {onlineUsers.includes(c?.user?._id) && (
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
          )}
          </div>
            <div className="ml-3">
              <p className="font-medium text-gray-900">{c.user.fullName} </p>
 <p className="text-sm text-gray-600 truncate">
                      {c.lastMessage}
                    </p>
            </div>
            </div>

            <Trash2Icon
            onClick={()=>dispatch(deleteChat({otherId:c.user._id}))}
            className="absolute right-[5%]"/>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-800">Friends</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Search Bar */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search friends..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Friends List */}
            <div className="overflow-y-auto max-h-96 p-6">
              {filteredFriends.length > 0 ? (
                <div className="space-y-3">
                  {filteredFriends.map((friend) => (
                    <div
                      key={friend._id}
                      className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="relative">
{friend.profileImage?(
                <img
              src={friend.profileImage.image}
              className="w-16 h-16  object-cover shadow-sm rounded-full"
            />
):

(<div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {friend.fullName[0]}
                          </div>)}
                          {onlineUsers.includes(friend._id) && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">{friend.fullName}</h3>
                          
                        </div>
                      </div>
                      <button
                        onClick={() =>{ setMyFriend(friend), console.log("done");
                          
  
                        }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Message</span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No friends found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}