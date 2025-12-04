import { createAsyncThunk } from "@reduxjs/toolkit";

export const getFriends= createAsyncThunk('getFriends', async (data, {rejectWithValue})=>{
      try {

        const response = await fetch('http://localhost:3000/getFriends', {
            method: "GET",
                        credentials: "include",

        }
        )
                 if (!response.ok) {
              const errorData = await response.json(); 
              return rejectWithValue(errorData);
            }
        const result = await response.json()
        // console.log(result)
        return result
    } catch (error) {
        return rejectWithValue(error)
    }
})

export const getFriendRequests= createAsyncThunk('getFriendRequests', async (data, {rejectWithValue})=>{
      try {

        const response = await fetch('http://localhost:3000/getRequest', {
            method: "GET",
                        credentials: "include",

        }
        )
                 if (!response.ok) {
              const errorData = await response.json(); 
              return rejectWithValue(errorData);
            }
        const result = await response.json()
        // console.log(result)
        return result
    } catch (error) {
        return rejectWithValue(error)
    }
})
 

export const getAllUsers= createAsyncThunk('getAllUsers', async (data, {rejectWithValue})=>{
      try {

        const response = await fetch('http://localhost:3000/getAllUsers', {
            method: "GET",
                        credentials: "include",

        }
        )
                 if (!response.ok) {
              const errorData = await response.json(); 
              return rejectWithValue(errorData);
            }
        const result = await response.json()
        // console.log(result)
        return result
    } catch (error) {
        return rejectWithValue(error)
    }
})
 
export const sendFriendRequest= createAsyncThunk('sendFriendRequest', async (data, {rejectWithValue})=>{

         try {
        // console.log(data)
        const response = await fetch('http://localhost:3000/sendRequest', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials:"include",

            body:JSON.stringify(data),
        }
        )
         if (!response.ok) {
              const errorData = await response.json(); 
              return rejectWithValue(errorData);
            }
        const result = await response.json()
        // console.log(result)

        return result
    } catch (error) {
        return rejectWithValue(error.message)
    }
})

export const actionRequest= createAsyncThunk('actionRequest', async (data, {rejectWithValue})=>{

         try {
        // console.log(data)
        const response = await fetch('http://localhost:3000/requestAction', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials:"include",

            body:JSON.stringify(data),
        }
        )
         if (!response.ok) {
              const errorData = await response.json(); 
              return rejectWithValue(errorData);
            }
        const result = await response.json()
        // console.log(result)

        return result
    } catch (error) {
        return rejectWithValue(error.message)
    }
})

export const getprofile= createAsyncThunk('getprofile', async (data, {rejectWithValue})=>{
      try {
let url;
        if(data){
url=`http://localhost:3000/profile/${data}`
}
else{
    url="http://localhost:3000/profile"
}
        const response = await fetch(url, {
            method: "GET",
                        credentials: "include",

        }
        )
                 if (!response.ok) {
              const errorData = await response.json(); 
              return rejectWithValue(errorData);
            }
        const result = await response.json()
        // console.log(result)
        return result
    } catch (error) {
        return rejectWithValue(error)
    }
})

export const updateProfile = createAsyncThunk('updateProfile', async (data, { rejectWithValue }) => {

    try {
        // console.log(data)
        const response = await fetch('http://localhost:3000/updateprofile', {
            method: "POST",
            body: data,
            credentials:"include"
        }
        )
                 if (!response.ok) {
              const errorData = await response.json(); 
              return rejectWithValue(errorData);
            }
        const result = await response.json()
        // console.log(result)

        return result
    } catch (error) {
        return rejectWithValue(error)
    }
})