import { createSlice } from "@reduxjs/toolkit";
import { actionRequest, getAllUsers, getFriendRequests, getFriends, getprofile, sendFriendRequest } from "./userAction";
import { checkUser } from "./authAction";

export const userSlice= createSlice({
      name: "userSlice",
initialState:{
    currentUser:{},
    friends:[],
    friendsRequests:[],
    sentRequests:[],
    users:[],
    data:{},
    contacts:[],
    loading:false,
message: null,
messageType:0,

},
    reducers: {
      
    clearMessage: (state) => {
      state.message = "";
      state.messageType = null;
    },
    },
  extraReducers:(builder)=>{
builder.addCase(getFriends.pending, (state)=>{
  state.loading=true;
})
.addCase(getFriends.fulfilled, (state, action)=>{
  state.loading=false;
  state.friends=action.payload.friends;
  
  
})
.addCase(getFriends.rejected, (state, action)=>{
  state.loading=false;
  state.message=action.payload.message;
  state.messageType=action.payload.status;
})

.addCase(getFriendRequests.pending, (state)=>{
  state.loading=true;
})
.addCase(getFriendRequests.fulfilled, (state, action)=>{
  state.loading=false;
  state.friendsRequests=action.payload.requests;
   
})
.addCase(getFriendRequests.rejected, (state, action)=>{
  state.loading=false;
  state.message=action.payload.message;
  state.messageType=action.payload.status;
})

.addCase(getAllUsers.pending, (state)=>{
  state.loading=true;
})
.addCase(getAllUsers.fulfilled, (state, action)=>{
  state.loading=false;
  state.users=action.payload.users;
  
})
.addCase(getAllUsers.rejected, (state, action)=>{
  state.loading=false;
  state.message=action.payload.message;
  state.messageType=action.payload.status;
})
.addCase(sendFriendRequest.pending, (state)=>{
  state.loading=true;
})
.addCase(sendFriendRequest.fulfilled, (state, action) => {
  state.loading = false;

  const friendId = action.payload.friendId;
  console.log(action.payload);
  

  if (state.sentRequests.includes(friendId)) {
    state.sentRequests = state.sentRequests.filter(id => id !== friendId);
  } else {
    state.sentRequests.push(friendId);
  }

  state.message = action.payload.message;
  state.messageType = action.payload.status;
})

.addCase(sendFriendRequest.rejected, (state, action)=>{
  state.loading=false;
  state.message=action.payload.message;
  state.messageType=action.payload.status;
})

.addCase(actionRequest.pending, (state)=>{
  state.loading=true;
})
.addCase(actionRequest.fulfilled, (state, action) => {
  state.loading = false;

  const { friendId, message, status } = action.payload;
console.log(friendId, message);

  if (message === "Request_Accepted") {
    // پہلے ensure کریں کہ duplicate نہ بنے
    if (!state.friends.includes(friendId)) {
      state.friends.push(friendId);
    }

    // remove from pending requests
state.friendsRequests = state.friendsRequests.filter(
  id => id.toString() !== friendId.toString()
);

  } 
  else if (message === "Request_Rejected") {
state.friendsRequests = state.friendsRequests.filter(
  id => id.toString() !== friendId.toString()
);

  }

  state.message = message;
  state.messageType = status;
})

.addCase(actionRequest.rejected, (state, action)=>{
  state.loading=false;
  state.message=action.payload.message;
  state.messageType=action.payload.status;
})
.addCase(checkUser.pending, (state)=>{
  state.loading=true;
})
.addCase(checkUser.fulfilled, (state, action)=>{
  state.loading=false;
state.sentRequests=action.payload.data.sentRequests
})
.addCase(checkUser.rejected, (state, action)=>{
  state.loading=false;
  state.message=action.payload.message;
  state.messageType=action.payload.status;
})

.addCase(getprofile.pending, (state)=>{
  state.loading=true;
})
.addCase(getprofile.fulfilled, (state, action)=>{
  state.loading=false;
state.data=action.payload.profile
console.log(action.payload.profile);

})
.addCase(getprofile.rejected, (state, action)=>{
  state.loading=false;
  state.message=action.payload.message;
  state.messageType=action.payload.status;
})
;
  },

})

export const { clearMessage } = userSlice.actions;
export default userSlice.reducer;