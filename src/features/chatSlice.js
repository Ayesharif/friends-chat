import { createSlice } from "@reduxjs/toolkit";
import { deleteChat, fetchMessages, getContacts, sendMessage } from "../features/chatAction";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    contacts: [],
    messages: [],
    onlineUsers:[],
    selectedChat: null,
    loading: false,
    status:null,
    error: null,
    message: null
  },
  reducers: {
    setOnlineUsers:(state, action)=>{
      state.onlineUsers=action.payload;
    },
    clearMessage:(state, action)=>{
      state.message="";
    },
    selectChat: (state, action) => {
      state.selectedChat = action.payload; // {otherId, productId}
      state.messages = []; // clear old messages
    },
    receiveMessage: (state, action) => {
      state.messages.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getContacts.fulfilled, (state, action) => {
        state.contacts = action.payload;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.messages = action.payload;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.messages.push(action.payload);
      })
      .addCase(deleteChat.pending, (state, action) => {
        state.loading=true
      })
      .addCase(deleteChat.fulfilled, (state, action) => {

        state.contacts=state.contacts.filter(c=> c.otherId!==action.payload.otherId);
        state.loading=false;
        state.message=action.payload.message;
        state.status=action.payload.status
      })
      .addCase(deleteChat.rejected, (state, action) => {
        state.loading=false;
        state.message=action.payload.message;
        state.status=action.payload.status
      })
      ;
  },
});

export const { selectChat, receiveMessage, clearMessage, setOnlineUsers } = chatSlice.actions;
export default chatSlice.reducer;