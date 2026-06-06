import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../store/authStore'

const teamMembers = [
  { roll: '24EG107C09', name: 'Danthuri Sai Harshith' },
  { roll: '24EG107B65', name: 'Vanka Sai Surya Prabhath' },
  { roll: '24EG107D29', name: 'Jakkidi Kruthika Reddy' },
  { roll: '24EG107H13', name: 'Shaik Mohiddin Kashim' },
  { roll: '24EG107D46', name: 'Pagidimarry Srishanth' },
]

const Footer = () => {
  const { isAuthenticated } = useAuth()
  const [showAbout, setShowAbout] = useState(false)

  return (
    <>
      {/* About Modal */}
      {showAbout && (
        <div
          onClick={() => setShowAbout(false)}
          style={{
            position:'fixed', inset:0,
            background:'rgba(0,0,0,0.5)',
            zIndex:200,
            display:'flex', alignItems:'center', justifyContent:'center',
            padding:20
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background:'var(--cur-card, #ffffff)',
              border:'1px solid var(--cur-border, #e8e8ed)',
              borderRadius:24, padding:36,
              maxWidth:500, width:'100%',
              position:'relative'
            }}
          >
            <button
              onClick={() => setShowAbout(false)}
              style={{
                position:'absolute', top:16, right:16,
                background:'none', border:'none', fontSize:20,
                cursor:'pointer', color:'var(--cur-muted)',
                lineHeight:1
              }}
            >✕</button>

            {/* Logo */}
            <div style={{textAlign:'center', marginBottom:24}}>
              <div style={{
                fontWeight:900, fontSize:32,
                color:'var(--cur-accent, #0066cc)',
                letterSpacing:-1, marginBottom:8
              }}>Socify</div>
              <div style={{
                display:'inline-block',
                background:'var(--cur-hover, #f0f4ff)',
                border:'1px solid var(--cur-border)',
                borderRadius:999, padding:'4px 14px',
                fontSize:12, color:'var(--cur-muted)',
                fontWeight:600, letterSpacing:1
              }}>TEAM 4 · AIML</div>
            </div>

            <p style={{
              fontSize:14, color:'var(--cur-muted)',
              lineHeight:1.7, textAlign:'center',
              marginBottom:28
            }}>
              Socify is a full-stack social media platform inspired by Twitter and Threads.
              Built with React, Node.js and MongoDB — featuring posts, likes, comments,
              follow/unfollow, interest-based feeds, real-time notifications and 6 beautiful themes.
            </p>

            <div style={{borderTop:'1px solid var(--cur-border)', paddingTop:20}}>
              <p style={{
                fontSize:11, fontWeight:700, letterSpacing:2,
                color:'var(--cur-muted)', textTransform:'uppercase',
                marginBottom:14, textAlign:'center'
              }}>Team Members</p>
              {teamMembers.map((m, i) => (
                <div key={i} style={{
                  display:'flex', alignItems:'center', justifyContent:'space-between',
                  padding:'10px 14px', borderRadius:12, marginBottom:6,
                  background: i % 2 === 0 ? 'var(--cur-hover, #f5f5f7)' : 'transparent'
                }}>
                  <div style={{display:'flex', alignItems:'center', gap:10}}>
                    <div style={{
                      width:32, height:32, borderRadius:'50%',
                      background:'var(--cur-accent, #0066cc)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontSize:13, fontWeight:700, color:'#fff', flexShrink:0
                    }}>
                      {m.name.split(' ').map(w => w[0]).slice(0,2).join('')}
                    </div>
                    <span style={{fontSize:13, color:'var(--cur-text)', fontWeight:500}}>
                      {m.name}
                    </span>
                  </div>
                  <span style={{
                    fontSize:11, color:'var(--cur-muted)',
                    fontFamily:'monospace', letterSpacing:0.5
                  }}>
                    {m.roll}
                  </span>
                </div>
              ))}
            </div>

            <p style={{
              textAlign:'center', fontSize:12,
              color:'var(--cur-muted)', marginTop:20
            }}>
              Built with ❤️ · React + Node.js + MongoDB
            </p>
          </div>
        </div>
      )}

      {/* Footer bar */}
      <footer style={{
        background:'var(--cur-card, #ffffff)',
        borderTop:'1px solid var(--cur-border, #e8e8ed)',
        padding: '20px 32px',
        marginLeft: isAuthenticated ? 80 : 0,
        marginBottom: isAuthenticated && window.innerWidth < 768 ? 60 : 0,
        transition:'margin 0.3s'
      }}>
        <div style={{
          maxWidth:1080, margin:'0 auto',
          display:'flex', alignItems:'center',
          justifyContent:'space-between', flexWrap:'wrap', gap:16
        }}>

          {/* Left — brand + tagline */}
          <div>
            <div style={{
              fontWeight:900, fontSize:18,
              color:'var(--cur-accent, #0066cc)',
              letterSpacing:-0.5, marginBottom:4
            }}>
              Socify
            </div>
            <p style={{
              fontSize:12, color:'var(--cur-muted)',
              margin:0, lineHeight:1.5
            }}>
              Connect. Share. Discover.<br/>
              <span style={{fontSize:11}}>© 2026 Team 4 · AIML</span>
            </p>
          </div>

          {/* Center — links */}
          <div style={{display:'flex', gap:20, flexWrap:'wrap', justifyContent:'center'}}>
            {[
              { label:'Home', to:'/' },
              { label:'Feed', to:'/feed' },
              { label:'Search', to:'/search' },
              { label:'Create Post', to:'/create-post' },
              { label:'Notifications', to:'/notifications' },
              { label:'Profile', to:'/user-profile' },
            ].map(link => (
              <NavLink key={link.to} to={link.to} style={{
                fontSize:12, color:'var(--cur-muted)',
                textDecoration:'none', fontWeight:500,
                transition:'color 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--cur-accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--cur-muted)'}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right — about us */}
          <div style={{display:'flex', alignItems:'center', gap:12}}>
            <button
              onClick={() => setShowAbout(true)}
              style={{
                padding:'8px 18px', borderRadius:999,
                border:'1px solid var(--cur-accent, #0066cc)',
                background:'transparent',
                color:'var(--cur-accent, #0066cc)',
                fontSize:12, fontWeight:700,
                cursor:'pointer', transition:'all 0.2s'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--cur-accent)'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'var(--cur-accent)'
              }}
            >
              About Us
            </button>
            <span style={{
              fontSize:11, color:'var(--cur-muted)',
              background:'var(--cur-hover)',
              border:'1px solid var(--cur-border)',
              borderRadius:999, padding:'4px 10px',
              fontWeight:600, letterSpacing:0.5
            }}>
              Team 4
            </span>
          </div>

        </div>
      </footer>
    </>
  )
}

export default Footer