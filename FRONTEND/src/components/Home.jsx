import React from 'react'
import { NavLink } from 'react-router-dom'

const Home = () => {
  return (
    <div style={{
      minHeight:'100vh', 
      background:'#ffffff', 
      color:'#1d1d1f', 
      fontFamily:'system-ui,-apple-system,sans-serif',
      overflowX:'hidden'
    }}>
      
      {/* Hero */}
      <section style={{
        background:'linear-gradient(160deg, #f0f4ff 0%, #ffffff 60%)',
        textAlign:'center', 
        padding: window.innerWidth < 768 ? '60px 20px 60px' : '120px 24px 100px',
        borderBottom:'1px solid #e8e8ed'
      }}>
        <div style={{
          display:'inline-block', padding:'6px 18px', borderRadius:999,
          background:'#e8f0fe', border:'1px solid #c7d7fc',
          fontSize:13, color:'#0066cc', marginBottom:28, fontWeight:600
        }}>
          ✦ Your new social home
        </div>

        <h1 style={{
          fontSize:'clamp(40px, 6vw, 76px)', 
          fontWeight:900,
          lineHeight:1.05, 
          letterSpacing:-2, 
          marginBottom:24,
          color:'#1d1d1f'
        }}>
          Connect. Share.<br/>
          <span style={{color:'#0066cc'}}>Discover.</span>
        </h1>

        <p style={{
          fontSize:18, color:'#6e6e73', maxWidth:500,
          margin:'0 auto 44px', lineHeight:1.7
        }}>
          A modern platform where your posts, interests and people 
          come together. Follow who matters, explore what you love.
        </p>

        <div style={{display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap'}}>
          <NavLink to="/register" style={{
            padding:'14px 36px', borderRadius:999, 
            background:'#0066cc',
            color:'#fff', textDecoration:'none', 
            fontSize:16, fontWeight:700,
            display:'inline-block'
          }}>
            Get Started — It's Free
          </NavLink>
          <NavLink to="/login" style={{
            padding:'14px 36px', borderRadius:999,
            border:'1px solid #d2d2d7', background:'#ffffff',
            color:'#1d1d1f', textDecoration:'none', 
            fontSize:16, fontWeight:500,
            display:'inline-block'
          }}>
            Sign In
          </NavLink>
        </div>
      </section>

      {/* Features */}
      <section style={{padding:'80px 80px', maxWidth:1080, margin:'0 auto'}}>
        <h2 style={{
          textAlign:'center', fontSize:36, fontWeight:800, 
          color:'#1d1d1f', marginBottom:12, letterSpacing:-1
        }}>
          Everything you need
        </h2>
        <p style={{
          textAlign:'center', color:'#6e6e73', 
          fontSize:16, marginBottom:56
        }}>
          Built for people who want to share, connect and discover.
        </p>

        <div style={{
          display:'grid', 
          gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', 
          gap:24
        }}>
          {[
            { icon:'🎯', title:'Interest-Based Feed', desc:'See posts tagged with topics you care about — Music, Tech, Art, Sports and more.' },
            { icon:'👥', title:'Follow & Connect', desc:'Build your network. Follow friends, discover creators, get notified in real time.' },
            { icon:'❤️', title:'Like, Comment, Share', desc:'Engage with posts you love. Real reactions from real people in your community.' },
            { icon:'🎨', title:'Beautiful Themes', desc:'Switch between 6 stunning themes — Ocean, Sunset, Forest, Lavender, Rose and Light.' },
            { icon:'📸', title:'Rich Media Posts', desc:'Share images alongside your thoughts. Your story, beautifully displayed.' },
            { icon:'🔔', title:'Smart Notifications', desc:'Never miss a like, comment or follow. Live updates keep you in the loop.' },
          ].map((f, i) => (
            <div key={i} style={{
              background:'#f5f5f7',
              border:'1px solid #e8e8ed',
              borderRadius:20, padding:'32px 28px',
              transition:'all 0.2s',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#ffffff'
                e.currentTarget.style.borderColor = '#0066cc'
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,102,204,0.1)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#f5f5f7'
                e.currentTarget.style.borderColor = '#e8e8ed'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{fontSize:32, marginBottom:16}}>{f.icon}</div>
              <h3 style={{fontSize:18, fontWeight:700, color:'#1d1d1f', marginBottom:10}}>{f.title}</h3>
              <p style={{fontSize:14, color:'#6e6e73', lineHeight:1.7, margin:0}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        textAlign:'center', 
        padding:'80px 24px',
        background:'linear-gradient(160deg, #f0f4ff 0%, #e8f0fe 100%)',
        borderTop:'1px solid #e8e8ed'
      }}>
        <h2 style={{fontSize:40, fontWeight:900, color:'#1d1d1f', marginBottom:16, letterSpacing:-1}}>
          Ready to join?
        </h2>
        <p style={{color:'#6e6e73', fontSize:17, marginBottom:40}}>
          Create your account in seconds. No credit card needed.
        </p>
        <NavLink to="/register" style={{
          padding:'16px 48px', borderRadius:999, 
          background:'#0066cc',
          color:'#fff', textDecoration:'none', 
          fontSize:17, fontWeight:700,
          display:'inline-block'
        }}>
          Create Account Now →
        </NavLink>
      </section>

      {/* Footer */}
      <footer style={{
        textAlign:'center', padding:'32px',
        borderTop:'1px solid #e8e8ed',
        color:'#a1a1a6', fontSize:13,
        background:'#ffffff'
      }}>
        © 2026 Social Media Platform · Built with React & Node.js
      </footer>
    </div>
  )
}

export default Home