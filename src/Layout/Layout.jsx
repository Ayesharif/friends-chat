import React from 'react'
import NavBar from '../component/NavBar'
import { Outlet, useLocation } from 'react-router-dom'

export default function Layout() {
  
   const location = useLocation();

  // Routes where Sidebar should NOT appear
  const hideSidebarRoutes = [""];

const shouldHideSidebar = location.pathname === "/";


  return (
    <div>

{!shouldHideSidebar && <NavBar/>      }
<Outlet/>      
    </div>
  )
}
