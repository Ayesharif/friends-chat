import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './component/Home'
import FriendChatLanding from './component/FriendChatLanding'
import Chat from './component/chat'
import Register from './component/register'
import Login from './component/login'
import Layout from './Layout/Layout'
import Profile from './component/profile'
import ProtectedRoute from './component/ProtectedRoute'
import EditProfile from './component/editProfile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <Routes>
<Route path='/' element={<Layout/>}>
<Route index element={<FriendChatLanding/>}/>
<Route path='/home' element={
    <ProtectedRoute>
      <Home/>
    </ProtectedRoute>
   }/>
<Route path='/profile/:id?' element={
   <ProtectedRoute>
     <Profile/>
   </ProtectedRoute>
  }/>
<Route path='/editprofile' element={
   <ProtectedRoute>
     <EditProfile/>
   </ProtectedRoute>
  }/>

<Route path='/chat/:id?' element={
  <ProtectedRoute>
   <Chat/>

 </ProtectedRoute>
}/>


  </Route>
<Route path='/login' element={<Login/>}/>
<Route path='/register' element={<Register/>}/>
  </Routes>
    </>
  )
}

export default App
