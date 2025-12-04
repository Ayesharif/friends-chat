import { createAsyncThunk } from "@reduxjs/toolkit";

export const getContacts = createAsyncThunk(
  "chat/getContacts",
  async () => {
    const res = await fetch("http://localhost:3000/contacts", {
      method: "GET",
      credentials: "include",
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to load contacts");

    return data.data;
  }
);

export const fetchMessages = createAsyncThunk(
  "chat/fetchMessages",
  async ({ otherId, productId }) => {
    const url = `http://localhost:3000/messages/${otherId}/${productId}`;

    const res = await fetch(url, {
      method: "GET",
      credentials: "include",
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to fetch messages");

    return data.data;
  }
);

export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async (msgData) => {
    const res = await fetch("http://localhost:3000/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(msgData),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to send message");

    return data.data;
  }
);

export const deleteChat = createAsyncThunk(
  "chat/deleteChat",
  async ({ otherId }) => {
    const res = await fetch("http://localhost:3000/deletechat", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        otherId
      })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to delete chat");

    return data;
  }
);