import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Agences from './pages/Agences'
import FullScreenNav from './Navigation/FullScreenNav'
import Navbar from './Navigation/Navbar'

const App = () => {

  return (
    <div>
      <Navbar />
      <FullScreenNav />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/agence' element={<Agences />} />
      </Routes>
    </div>
  )
}

export default App