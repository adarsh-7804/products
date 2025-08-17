import React from 'react'
import { useState } from 'react'
import { Routes , Route ,Link, useLocation} from 'react-router-dom'
import Home from './components/Home'
import Details from './components/Details'
import Create from './components/Create'
import Edit from './components/Edit'

function App() {
  const [count, setCount] = useState(0)
  const {search , pathname} = useLocation()

  return (

    
    <div className='h-screen w-screen flex  '>

      {(pathname != '/' || search.length > 0) && (<Link to="/" className='text-red-400 absolute left-[18%] top-[3%]' >Home</Link>) }

      
    <Routes>
        <Route path="/" Component={Home } />
        <Route path="/create" Component={Create} />
        <Route path="/details/:id" Component={Details} />
        <Route path="/edit/:id" Component={Edit} />
   </Routes>

    

    </div>
  )}

export default App



{/*  */}