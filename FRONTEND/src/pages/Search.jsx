import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../store/authStore'
import Sidebar from '../components/Sidebar'
import { API_URL } from '../../config.js'

const INTERESTS = ['Music','Tech','Sports','Art','Gaming','Food','Travel','Fashion','Finance','Health']

const Search = () => {
  const [query, setQuery] = useState('')
  const [userResults, setUserResults] = useState([])
  const [posts, setPosts] = useState([])
  const [activeInterest, setActiveInterest] = useState('All')
  const [searching, setSearching] = useState(false)
  const [loadingPosts, setLoadingPosts] = useState(false)
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const userInterests = currentUser?.interests || []
    if (userInterests.length > 0) {
      setActiveInterest(userInterests[0])
      fetchInterestPosts(userInterests)
    } else {
      fetchInterestPosts([])
    }
  }, [currentUser?._id])

  const fetchInterestPosts = async (interests) => {
    setLoadingPosts(true)
    try {
      const q = interests.length > 0 ? `?interests=${interests.join(',')}` : ''
      const res = await fetch(`${API_URL}/posts/by-interests${q}`, { credentials: 'include' })
      if (res.ok) {
        const data = await res.json()
        setPosts(data.posts || [])
      }
    } catch (err) { console.error(err) }
    finally { setLoadingPosts(false) }
  }

  const handleSearch = async (e) => {
    const val = e.target.value
    setQuery(val)
    if (!val.trim()) { setUserResults([]); return }
    setSearching(true)
    try {
      const res = await fetch(`${API_URL}/user/search/${val}`, { credentials: 'include' })
      const data = await res.json()
      setUserResults(data.payload || [])
    } catch (err) { console.error(err) }
    finally { setSearching(false) }
  }

  const handleInterestFilter = (interest) => {
    setActiveInterest(interest)
    fetchInterestPosts(interest === 'All' ? [] : [interest])
  }

  const handleLike = async (postId) => {
    try {
      const res = await fetch(`${API_URL}/likes/${postId}`, { method:'PUT', credentials:'include' })
      if (res.ok) {
        const data = await res.json()
        setPosts(prev => prev.map(p => p._id === postId
          ? { ...p, likesCount: data.likesCount, likes: data.liked
              ? [...(p.likes||[]), currentUser._id]
              : (p.likes||[]).filter(id => id !== currentUser._id) }
          : p
        ))
      }
    } catch(err) { console.error(err) }
  }

  return (
    <div style={{minHeight:'100vh', background:'var(--cur-bg)'}}>
      <Sidebar />
      <main style={{
         marginLeft: window.innerWidth >= 768 ? 80 : 0,
        padding: window.innerWidth < 768 ? '16px 12px' : '32px 48px'
        }}>

        {/* Search bar */}
        <input
          value={query}
          onChange={handleSearch}
          placeholder="Search people by username..."
          style={{
            width:'100%', maxWidth:600, padding:'12px 20px', 
            borderRadius:999, border:'1px solid var(--cur-border)',
            background:'var(--cur-card)', color:'var(--cur-text)',
            fontSize:14, outline:'none', display:'block',
            marginBottom:24
          }}
        />

        {/* User search results */}
        {query ? (
          <div style={{maxWidth:600, marginBottom:24}}>
            {searching && <p style={{color:'var(--cur-muted)', fontSize:13}}>Searching...</p>}
            {userResults.map(user => (
              <div key={user._id}
                onClick={() => navigate(`/profile/${user._id}`)}
                style={{
                  display:'flex', alignItems:'center', gap:12,
                  background:'var(--cur-card)', padding:'12px 16px',
                  borderRadius:14, marginBottom:8, cursor:'pointer',
                  border:'1px solid var(--cur-border)'
                }}>
                <div style={{
                  width:42, height:42, borderRadius:'50%', 
                  background:'var(--cur-accent)', opacity:0.8,
                  overflow:'hidden', display:'flex', alignItems:'center', 
                  justifyContent:'center', flexShrink:0
                }}>
                  {user.profileImageUrl
                    ? <img src={user.profileImageUrl} style={{width:'100%',height:'100%',objectFit:'cover'}} />
                    : <span style={{fontWeight:'bold',color:'#fff',fontSize:16}}>{user.username?.[0]?.toUpperCase()}</span>
                  }
                </div>
                <div>
                  <p style={{fontWeight:600, fontSize:14, color:'var(--cur-text)', margin:0}}>{user.username}</p>
                  <p style={{fontSize:12, color:'var(--cur-muted)', margin:0}}>{user.firstname} {user.lastname}</p>
                </div>
              </div>
            ))}
            {!searching && userResults.length === 0 && (
              <p style={{color:'var(--cur-muted)', fontSize:13}}>No users found.</p>
            )}
          </div>
        ) : (
          <>
            {/* Interest pills */}
            <div style={{display:'flex', gap:8, flexWrap:'wrap', marginBottom:28}}>
              {['All', ...INTERESTS].map(interest => (
                <button key={interest} onClick={() => handleInterestFilter(interest)}
                  style={{
                    padding:'7px 18px', borderRadius:999, fontSize:13, 
                    cursor:'pointer', border:'none', fontWeight:500,
                    background: activeInterest === interest ? 'var(--cur-accent)' : 'var(--cur-card)',
                    color: activeInterest === interest ? '#fff' : 'var(--cur-text)',
                    outline: activeInterest === interest ? 'none' : '1px solid var(--cur-border)',
                    transition:'all 0.15s'
                  }}>
                  {interest}
                </button>
              ))}
            </div>

            {/* 2-column grid */}
            {loadingPosts ? (
              <p style={{color:'var(--cur-muted)', textAlign:'center', padding:40}}>Loading...</p>
            ) : posts.length === 0 ? (
              <div style={{textAlign:'center', padding:60}}>
                <p style={{color:'var(--cur-muted)', fontSize:16}}>No posts for this interest yet.</p>
                <p style={{color:'var(--cur-muted)', fontSize:13, marginTop:8}}>
                  Set your interests in Edit Profile to see personalized content.
                </p>
              </div>
            ) : (
              <div style={{
                display:'grid', 
                gridTemplateColumns: window.innerWidth < 768 ? '1fr' : 'repeat(2, 1fr)',
                gap:20,
                maxWidth:1200
              }}>
                {posts.map(post => {
                  const isLiked = post.likes?.some(id => 
                    (id?._id||id)?.toString() === currentUser?._id?.toString()
                  )
                  return (
                    <div key={post._id} style={{
                      background:'var(--cur-card)', 
                      border:'1px solid var(--cur-border)',
                      borderRadius:18, padding:20, 
                      display:'flex', flexDirection:'column', gap:12
                    }}>
                      {/* Author */}
                      <div style={{display:'flex', alignItems:'center', gap:10}}>
                        <div style={{
                          width:38, height:38, borderRadius:'50%', 
                          background:'var(--cur-accent)', opacity:0.8,
                          overflow:'hidden', display:'flex', 
                          alignItems:'center', justifyContent:'center', flexShrink:0
                        }}>
                          {post.user?.profileImageUrl
                            ? <img src={post.user.profileImageUrl} style={{width:'100%',height:'100%',objectFit:'cover'}} />
                            : <span style={{fontWeight:'bold',color:'#fff',fontSize:14}}>{post.user?.username?.[0]?.toUpperCase()}</span>
                          }
                        </div>
                        <div style={{flex:1}}>
                          <p style={{fontWeight:600, fontSize:13, color:'var(--cur-text)', margin:0,
                            cursor:'pointer'}}
                            onClick={() => navigate(`/profile/${post.user?._id}`)}>
                            {post.user?.username}
                          </p>
                          <p style={{fontSize:11, color:'var(--cur-muted)', margin:0}}>
                            {new Date(post.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        {post.category && (
                          <span style={{
                            fontSize:11, padding:'3px 10px', borderRadius:999,
                            background:'var(--cur-accent)', color:'#fff', fontWeight:600
                          }}>{post.category}</span>
                        )}
                      </div>

                      {/* Content */}
                      <p style={{fontSize:14, color:'var(--cur-text)', lineHeight:1.6, margin:0}}>
                        {post.content}
                      </p>

                      {/* Image */}
                      {post.postImageUrl && (
                        <div style={{borderRadius:12, overflow:'hidden', background:'var(--cur-hover)'}}>
                          <img src={post.postImageUrl} 
                            style={{width:'100%', height:200, objectFit:'cover', display:'block'}} />
                        </div>
                      )}

                      {/* Like & Comment */}
                      <div style={{display:'flex', gap:20, paddingTop:8, borderTop:'1px solid var(--cur-border)'}}>
                        <button
                          onClick={() => handleLike(post._id)}
                          style={{
                            display:'flex', alignItems:'center', gap:6,
                            background:'none', border:'none', cursor:'pointer',
                            color: isLiked ? '#0066cc' : 'var(--cur-muted)',
                            fontSize:13, fontWeight: isLiked ? 600 : 400
                          }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                            fill={isLiked ? '#0066cc' : 'none'} viewBox="0 0 24 24" stroke={isLiked ? '#0066cc' : 'currentColor'}>
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                             d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905a3.61 3.61 0 01-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                              </svg>
                            {post.likesCount || 0}
                        </button>
                        <button
                          onClick={() => navigate(`/profile/${post.user?._id}`)}
                          style={{
                            display:'flex', alignItems:'center', gap:6,
                            background:'none', border:'none', cursor:'pointer',
                            color:'var(--cur-muted)', fontSize:13
                          }}>
                          💬 {post.commentsCount || 0}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default Search