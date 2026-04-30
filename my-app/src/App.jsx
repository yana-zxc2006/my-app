import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import EntityList from './pages/EntityList/EntityList'
import EntityDetail from './pages/EntityDetail/EntityDetail'
import Auth from './pages/Auth/Auth'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/entities" element={<EntityList />} />
        <Route path="/entities/:id" element={<EntityDetail />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App