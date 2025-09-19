import { Route, Routes } from 'react-router-dom'
import Home from './homePage.jsx'
import GameS1 from './gameS1.jsx'

function MainPage(){

  return (
    <Routes>
    <Route path = "/" element={<Home/>}/>
    <Route path='/Gstage1' element={<GameS1/>}/>
    </Routes>
  )
}

export default MainPage
