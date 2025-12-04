import React, { useEffect, useState } from "react";
import ContactList from "../component/chatList";
import Messages from "../component/Messages";
import { useDispatch, useSelector } from "react-redux";
import { fetchMessages, getContacts } from "../features/chatAction";
import { useParams } from "react-router-dom";
import { clearMessage, selectChat, setOnlineUsers } from "../features/chatSlice";
import { getFriends } from "../features/userAction";
import Loader from "./loader";
import { handleError, handleSuccess } from "./tosters";
import { socket } from "../../socket";


export default function Chats() {

  const { id } = useParams();

  const [myFriend, setMyFriend] = useState("");
  const [selected, setSelected] = useState(false);
  const [haveChats, setHaveChats] = useState(true);
  const [showContacts, setShowContacts] = useState(true);
  const dispatch= useDispatch();
const {status, message, loading, onlineUsers}= useSelector((state)=>state.chat)
const {currentUser}= useSelector((state)=>state.auth)
let otherId;
const myId =  currentUser._id;
// console.log(myId);

useEffect(()=>{

    if(myFriend){
otherId=myFriend._id
// console.log(myFriend);

}
else if(id){
  otherId=id
}
    if (otherId) {
      
      // console.log(otherId);
      
      setSelected(true)
      dispatch(selectChat({ otherId: otherId }));
      dispatch(fetchMessages({ otherId: otherId }));
    }
    

  },[myFriend, id])


  useEffect(()=>{
    socket.emit("user-online", myId);
socket.on("online-users", (onlineUsers) => {
  dispatch(setOnlineUsers(onlineUsers));  // save in state
});
console.log(onlineUsers);

  },[]);

      useEffect(() => {

          if (status===1) {
               handleSuccess(message)
          }
          if (status === 0 ) {
             
               handleError(message)
          }
    
          if (status !== null) {
              dispatch(clearMessage());
          }
      }, [status, message, dispatch]);

  return (
    <div className="min-h-[80vh] w-full flex flex-col items-center gap-5 py-5 bg-gray-100">
   {loading && <Loader/>}
      {haveChats ? (
        <div className="grid lg:grid-cols-[30%_1fr] md:grid-cols-[40%_1fr] grid-cols-1 w-[90%] h-[85vh] border border-gray-300 rounded-xl shadow-lg overflow-hidden bg-white">
          
          <div
            className={`${showContacts ? "block" : "hidden md:block"}`}
          >
            <ContactList
              setSelected={setSelected} 
              setMyFriend={setMyFriend} 
              setShowContacts={setShowContacts}
              setHaveChats={setHaveChats}
            />
          </div>

          {/* CHAT BOX */}
          <div
            className={`${showContacts ? "hidden md:block" : "block" }  overflow-y-scroll bg-gray-50`}
          >
            {selected ? (
              <Messages
                setSelected={setSelected}
                setShowContacts={setShowContacts}
                newChat={myFriend}
              />
            ) : (
              <div className="flex items-center justify-center h-full bg-gray-50">
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fa-regular fa-comment-dots text-4xl text-blue-600"></i>
                  </div>
                  <p className="text-2xl font-light text-gray-700">No chat selected !</p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-[50vh]">
          <div className="text-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-regular fa-comments text-5xl text-gray-400"></i>
            </div>
            <p className="text-2xl font-light text-gray-700">You don't have any chat !</p>
          </div>
        </div>
      )}
    </div>
  );
}