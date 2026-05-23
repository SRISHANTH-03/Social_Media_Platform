import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import { useAuth } from '../store/authStore'
import { API_URL } from '../../config.js'
import { useState, useEffect } from 'react'

function RootLayout() {
  const { isAuthenticated } = useAuth()
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (!isAuthenticated) return
    const fetchUnread = async () => {
      try {
        const res = await fetch(`${API_URL}/notification`, { credentials: 'include' })
        if (res.ok) {
          const data = await res.json()
          setUnreadCount((data.notifications || []).filter(n => !n.isRead).length)
        }
      } catch (err) {}
    }
    fetchUnread()
    const interval = setInterval(fetchUnread, 15000)
    return () => clearInterval(interval)
  }, [isAuthenticated])
  return (
    <div>
      {isAuthenticated ? <Sidebar unreadCount={unreadCount} /> : <Header />}

      <div className='min-h-screen' style={{
        marginLeft: isAuthenticated && window.innerWidth >= 768 ? 80 : 0,
        paddingBottom: isAuthenticated && window.innerWidth < 768 ? 60 : 0
      }}>
        <Outlet />
      </div>

      {!isAuthenticated && <Footer />}
    </div>
  )
}

export default RootLayout