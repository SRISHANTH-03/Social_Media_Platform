import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

import { GoogleOAuthProvider } from '@react-oauth/google'

import { loadSavedTheme } from './styles/themes'
loadSavedTheme()

ReactDOM.createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId="294123448374-e2jorlp594vgk77f987622033jr86bhf.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
)