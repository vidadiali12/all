import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Create from './Components/Create'
import Delete from './Components/Delete'
import Edit from './Components/Edit'
import Navbar from './Components/Navbar/Navbar'

function App() {

  return (
    <>
      <Navbar content={
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/create' element={<Create />} />
          <Route path='/delete/:id' element={<Delete />} />
          <Route path='/edit/:id' element={<Edit />} />
        </Routes>
      } />
    </>
  )
}

export default App