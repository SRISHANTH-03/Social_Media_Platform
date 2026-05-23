import React from "react"
import { NavLink } from "react-router-dom"
import { useAuth } from "../store/authStore"
import Notifications from "./Notifications"
import { API_URL } from '../../config.js'
import {
  navbarClass,
  navContainerClass,
  navBrandClass,
  navLinksClass,
  navLinkClass,
  navLinkActiveClass,
  primaryBtn,
  secondaryBtn,
} from "../styles/common"

const Header = () => {
  const { currentUser, isAuthenticated, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    window.location.href = "/"
  }

    if (isAuthenticated) return null

  return (
    <nav className={navbarClass}>
      

        {/* Logo */}
        <div style={{textAlign:'center', marginBottom:24}}>
              <div style={{
                fontWeight:900, fontSize:32,
                color:'var(--cur-accent, #0066cc)',
                letterSpacing:-1, marginBottom:8
              }}>Socify</div>

        {/* Nav Links */}
        <div className={navLinksClass}>
          <NavLink to="/"
            className={({ isActive }) => isActive ? navLinkActiveClass : navLinkClass}>
            Home
          </NavLink>

          {isAuthenticated && (
            <>
              <NavLink to="/feed"
                className={({ isActive }) => isActive ? navLinkActiveClass : navLinkClass}>
                Feed
              </NavLink>
              <NavLink to="/create-post"
                className={({ isActive }) => isActive ? navLinkActiveClass : navLinkClass}>
                + Post
              </NavLink>
              <NavLink to="/user-profile"
                className={({ isActive }) => isActive ? navLinkActiveClass : navLinkClass}>
                Profile
              </NavLink>
            </>
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              {/* 🔔 Bell icon */}
              <Notifications />

              <span className="text-sm text-gray-700">
                Welcome, {currentUser?.firstname}
              </span>
              <button onClick={handleLogout} className={secondaryBtn}>
                Logout
              </button>
            </div>
          ) : (
            <>
              <NavLink to="/login" className={secondaryBtn}>Login</NavLink>
              <NavLink to="/register" className={primaryBtn}>Sign Up</NavLink>
            </>
          )}
        </div>

      </div>
    </nav>
  )
}

export default Header