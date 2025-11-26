import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import Home from './components/Home/Home'
import Navbar from './components/Navbar/Navbar'
import SaveNavigation from './components/SaveNavigation'
import About from './components/About/About'

function App() {
  const location = useLocation()
  const noNavbar = location.pathname === '/register' || location.pathname === "/"

  return (
    <>
      {
        noNavbar ?
          <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/register' element={<Register />} />
          </Routes>
          :
          <Navbar content={
            <Routes>
              <Route element={<SaveNavigation />}>
                <Route path='/home' element={<Home />} />
                <Route path='/about' element={<About />} />
              </Route>
            </Routes>
          } />
      }
    </>
  )
}

export default App
