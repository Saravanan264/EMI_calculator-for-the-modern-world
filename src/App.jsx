import { useState } from 'react'
import Login from './components/Login'
import Navbar from './components/Navbar'
import CategoryBar from './components/CategoryBar'
import Home from './components/Home'
import HomeLoan from './components/HomeLoan'
import VehicleLoan from './components/VehicleLoan'
import EducationLoan from './components/EducationLoan'
import GoldLoan from './components/GoldLoan'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [view, setView] = useState('home')

  const handleLogin = (credentials) => {
    setUser(credentials)
    setView('home')
  }

  const handleLogout = () => {
    setUser(null)
    setView('home')
  }

  const renderView = () => {
    switch (view) {
      case 'home': return <Home setView={setView} />
      case 'home-loan': return <HomeLoan />
      case 'vehicle-loan': return <VehicleLoan />
      case 'education-loan': return <EducationLoan />
      case 'gold-loan': return <GoldLoan />
      default: return <Home setView={setView} />
    }
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app-container">
      <Navbar onLogout={handleLogout} />
      <CategoryBar currentView={view} setView={setView} />
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  )
}

export default App
