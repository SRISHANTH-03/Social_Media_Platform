import React from 'react'
import { NavLink } from 'react-router-dom'

const Home = () => {
  return (
    <div style={{minHeight:'100vh', background:'#0a0a0f', color:'#ffffff', fontFamily:'system-ui,sans-serif'}}>
      
      {/* Nav */}
      <nav style={{display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'20px 48px', borderBottom:'1px solid rgba(255,255,255,0.08)'}}>
        <span style={{fontWeight:900, fontSize:22, letterSpacing:-1, color:'#7c6bff'}}>Social</span>
        <div style={{display:'flex', gap:12}}>
          <NavLink to="/login" style={{padding:'8px 20px', borderRadius:999,
            border:'1px solid rgba(255,255,255,0.2)', color:'#fff',
            textDecoration:'none', fontSize:14, fontWeight:500}}>
            Login
          </NavLink>
          <NavLink to="/register" style={{padding:'8px 20px', borderRadius:999,
            background:'#7c6bff', color:'#fff',
            textDecoration:'none', fontSize:14, fontWeight:600}}>
            Sign Up Free
          </NavLink>
        </div>
      </nav>

      {/* Hero */}
      <section style={{textAlign:'center', padding:'100px 24px 80px'}}>
        <div style={{display:'inline-block', padding:'6px 16px', borderRadius:999,
          background:'rgba(124,107,255,0.15)', border:'1px solid rgba(124,107,255,0.3)',
          fontSize:13, color:'#a89fff', marginBottom:28, fontWeight:500}}>
          ✦ Your new social home
        </div>
        <h1 style={{fontSize:'clamp(36px, 6vw, 72px)', fontWeight:900,
          lineHeight:1.1, letterSpacing:-2, marginBottom:24,
          background:'linear-gradient(135deg, #ffffff 0%, #a89fff 50%, #7c6bff 100%)',
          WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'}}>
          Connect. Share.<br/>Discover.
        </h1>
        <p style={{fontSize:18, color:'rgba(255,255,255,0.55)', maxWidth:520,
          margin:'0 auto 40px', lineHeight:1.7}}>
          A modern platform where your posts, interests and people come together. 
          Follow who matters, explore what you love.
        </p>
        <div style={{display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap'}}>
          <NavLink to="/register" style={{
            padding:'14px 36px', borderRadius:999, background:'#7c6bff',
            color:'#fff', textDecoration:'none', fontSize:16, fontWeight:700,
            boxShadow:'0 0 40px rgba(124,107,255,0.4)'}}>
            Get Started — It's Free
          </NavLink>
          <NavLink to="/login" style={{
            padding:'14px 36px', borderRadius:999,
            border:'1px solid rgba(255,255,255,0.15)',
            color:'rgba(255,255,255,0.8)', textDecoration:'none', fontSize:16, fontWeight:500}}>
            Sign In
          </NavLink>
        </div>
      </section>

      {/* Feature cards */}
      <section style={{padding:'0 24px 80px', maxWidth:1000, margin:'0 auto'}}>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:20}}>
          {[
            { icon:'✦', title:'Interest-Based Feed', desc:'See posts tagged with topics you care about — Music, Tech, Art, Sports and more.' },
            { icon:'◈', title:'Follow & Connect', desc:'Build your network. Follow friends, discover creators, get notified in real time.' },
            { icon:'❋', title:'Like, Comment, Share', desc:'Engage with posts you love. Real reactions from real people in your community.' },
            { icon:'◉', title:'Beautiful Themes', desc:'Switch between 6 stunning themes — Ocean, Sunset, Forest, Lavender, Rose and Light.' },
            { icon:'⬡', title:'Rich Media Posts', desc:'Share images alongside your thoughts. Your story, beautifully displayed.' },
            { icon:'◎', title:'Smart Notifications', desc:'Never miss a like, comment or follow. Live updates keep you in the loop.' },
          ].map((f, i) => (
            <div key={i} style={{
              background:'rgba(255,255,255,0.03)',
              border:'1px solid rgba(255,255,255,0.08)',
              borderRadius:20, padding:'28px 24px',
              transition:'border-color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor='rgba(124,107,255,0.4)'}
              onMouseLeave={e => e.currentTarget.style.borderColor='rgba(255,255,255,0.08)'}
            >
              <div style={{fontSize:28, marginBottom:14, color:'#a89fff'}}>{f.icon}</div>
              <h3 style={{fontSize:17, fontWeight:700, color:'#fff', marginBottom:10}}>{f.title}</h3>
              <p style={{fontSize:14, color:'rgba(255,255,255,0.45)', lineHeight:1.7}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{textAlign:'center', padding:'60px 24px 40px',
        borderTop:'1px solid rgba(255,255,255,0.06)'}}>
        <h2 style={{fontSize:36, fontWeight:800, color:'#fff', marginBottom:16, letterSpacing:-1}}>
          Ready to join?
        </h2>
        <p style={{color:'rgba(255,255,255,0.45)', fontSize:16, marginBottom:32}}>
          Create your account in seconds. No credit card needed.
        </p>
        <NavLink to="/register" style={{
          padding:'14px 40px', borderRadius:999, background:'#7c6bff',
          color:'#fff', textDecoration:'none', fontSize:16, fontWeight:700,
          boxShadow:'0 0 40px rgba(124,107,255,0.35)'}}>
          Create Account Now
        </NavLink>
      </section>

      {/* Footer */}
      <footer style={{textAlign:'center', padding:'28px',
        borderTop:'1px solid rgba(255,255,255,0.06)',
        color:'rgba(255,255,255,0.25)', fontSize:13}}>
        © 2026 Social Media Platform · Built with React & Node.js
      </footer>
    </div>
  )
}

export default Home