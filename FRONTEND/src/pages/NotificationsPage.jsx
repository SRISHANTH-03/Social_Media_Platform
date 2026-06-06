import React, { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import { API_URL } from '../../config.js'

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchNotifs = async () => {
    try {
      const r = await fetch(`${API_URL}/notification`, { credentials: 'include' })
      const d = await r.json()
      setNotifications(d.notifications || [])
    } catch(e) {}
    finally { setLoading(false) }
  }

  useEffect(() => {
    fetchNotifs()
    const interval = setInterval(fetchNotifs, 15000)
    return () => clearInterval(interval)
  }, [])

  const clearAll = async () => {
    await fetch(`${API_URL}/notification`, { method: 'DELETE', credentials: 'include' })
    setNotifications([])
  }

  const getIcon = (type) => {
    if (type === 'like') return '❤️'
    if (type === 'comment') return '💬'
    if (type === 'follow') return '👤'
    if (type === 'followRequest') return '🔔'
    return '🔔'
  }

  return (
    <div style={{minHeight:'100vh', background:'var(--cur-bg)'}}>
      <Sidebar />
      <main style={{marginLeft:80, maxWidth:680, margin:'0 auto', padding:'32px 16px 32px 96px'}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24}}>
          <h1 style={{fontSize:22, fontWeight:700, color:'var(--cur-text)'}}>Notifications</h1>
          {notifications.length > 0 && (
            <button onClick={clearAll} style={{fontSize:13, color:'#ef4444', background:'none', border:'none', cursor:'pointer'}}>
              Clear all
            </button>
          )}
        </div>
        {loading
          ? <p style={{textAlign:'center', color:'var(--cur-muted)', padding:40}}>Loading...</p>
          : notifications.length === 0
            ? <p style={{textAlign:'center', color:'var(--cur-muted)', padding:40}}>No notifications yet</p>
            : notifications.map(n => (
              <div key={n._id} style={{
                display:'flex', alignItems:'center', gap:12,
                background:'var(--cur-card)', padding:'14px 16px',
                borderRadius:14, marginBottom:8,
                borderLeft: !n.isRead ? '3px solid var(--cur-accent)' : '3px solid transparent',
                border:`1px solid var(--cur-border)`
              }}>
                <div style={{width:40, height:40, borderRadius:'50%', background:'var(--cur-hover)',
                  overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                  {n.sender?.profileImageUrl
                    ? <img src={n.sender.profileImageUrl} style={{width:'100%', height:'100%', objectFit:'cover'}} />
                    : <span style={{fontWeight:'bold', color:'var(--cur-text)'}}>{n.sender?.username?.[0]?.toUpperCase()}</span>
                  }
                </div>
                <div style={{flex:1}}>
                  <p style={{fontSize:14, color:'var(--cur-text)'}}>
                    <strong>{n.sender?.username}</strong> {getIcon(n.type)} {n.message}
                  </p>
                  <p style={{fontSize:12, color:'var(--cur-muted)', marginTop:2}}>{new Date(n.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))
        }
      </main>
    </div>
  )
}

export default NotificationsPage