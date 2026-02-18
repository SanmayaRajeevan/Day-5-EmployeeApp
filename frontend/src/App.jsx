import './App.css'
import Navbar from './components/Navbar'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ViewEmployee from './components/ViewEmployee'
import AddEmployee from './components/AddEmployee'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<ViewEmployee/>} />
        <Route path="/add" element={<AddEmployee />} />
      </Routes>
    </div>
  )
}

export default App
