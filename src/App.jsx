import LandingPage from '../pages/LandingPage'
import LoginPage from '../pages/LoginPage'

function App() {
  return window.location.pathname === '/login' ? <LoginPage /> : <LandingPage />
}

export default App
