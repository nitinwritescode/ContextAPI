import { useState } from 'react'
import UserContext from '../UserContext/UserContext'
import './App.css'
import Login from '../Components/Login'
import Profile from '../Components/profile'

function App() {
  const [user, setuser] = useState('') 

  return (
    <UserContext.provider value = { { user , setuser}}>
      <Login/>
      <Profile/>
    </ UserContext.provider>
  )
}

export default App
