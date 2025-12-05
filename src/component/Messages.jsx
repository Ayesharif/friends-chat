import React, { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { socket } from "../../socket";
import { fetchMessages } from "../features/chatAction";
import { receiveMessage } from "../features/chatSlice";
import { useNavigate } from "react-router-dom";
import { User, X } from "lucide-react";
import { timeAgo } from "../utils/time";

export default function Messages({ setSelected, setShowContacts, newChat }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedChat, messages, contacts, onlineUsers } = useSelector((state) => state.chat);
  const { currentUser } = useSelector((state) => state.auth);
 
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const [text, setText] = useState("");
  const myId = currentUser._id;
  
  if (!selectedChat) return null;
  const { otherId} = selectedChat;
  // console.log("this is other id", otherId);
  // console.log("this is my id", myId);
  
  
  const userData= contacts?.find(user=> user.user._id == otherId );
  
  const roomId = [myId, otherId].sort().join("_");

  useEffect(() => {
    socket.emit("join_room", roomId);
  }, [roomId]);

  useEffect(() => {
    const handler = (msg) => dispatch(receiveMessage(msg));
    socket.on("receive_message", handler);

    

    return () => socket.off("receive_message", handler);
  }, [dispatch]);

  const sendMsg = () => {
    if (!text.trim()) return;

    const data = {
      roomId,
      senderId: myId,
      receiverId: otherId,

      message: text
    };

    socket.emit("send_message", data);
    setText("");
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMsg()
    }
  };
  
  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="flex items-center w-full justify-between p-2 border-b border-gray-200 bg-white shadow-sm">
        <div className="flex items-center gap-5 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={()=>navigate(`/profile/${userData?.user?._id||newChat._id}`)}>

             
          {
            userData?.user?.image? (
              <img src={userData?.user?.image?.image || newChat.profileImage.image}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-blue-100"
                alt="" />
            ) : (
<div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {`${userData?.user?.fullName[0] || newChat.fullName[0]}`}
                          </div>
            )
          }
          <div>
            <p className="text-md font-bold text-gray-900">{`${userData?.user?.fullName || newChat.fullName}`}</p>
            {onlineUsers.includes(userData?.user?._id ) ?
(              <p className="text-sm text-gray-500">🟢 Active now</p>):
(              <p className="text-sm text-gray-500">🔴 Offline</p>)
}
          </div>
        </div>
        <div>
          < X
            className="fa-solid fa-xmark text-2xl cursor-pointer text-gray-600 hover:text-gray-900 transition-colors"
            onClick={() => {setSelected(false), setShowContacts(true)}}
          />
        </div>
      </div>


      
      <div className="flex-1 p-4 overflow-y-scroll">
        {messages.map((m) => (
          <div
            key={m._id}
            className={`mb-3 ${m.senderId === myId ? "text-right" : "text-left"}`}>
            <p className={`inline-block px-3 py-2 rounded-lg shadow-sm
                ${m.senderId === myId ? "bg-blue-600 text-white" : "bg-white text-gray-800 border border-gray-200"}`}>
              {m.message}

            </p>
            <p className="text-xs text-gray-400 mt-1">{timeAgo(m.createdAt)}</p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 flex border-t border-gray-200 bg-white">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Type a message..."
        />
        <button onClick={sendMsg} className="ml-2 bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-lg shadow-sm transition-colors">
          Send
        </button>
      </div>
    </div>
  );
}