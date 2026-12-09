import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

// The signed-in member (or null) and account actions
export const useAuth = () => useContext(AuthContext)
