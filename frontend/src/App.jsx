import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [backendStatus, setBackendStatus] = useState('Connecting...')

  useEffect(() => {
    fetch('http://127.0.0.1:8000/health')
      .then(response => {
        if (!response.ok) {
          throw new Error('Backend error')
        }
        return response.json()
      })
      .then(data => {
        setBackendStatus(data.status === 'healthy' ? 'Connected' : 'Unhealthy')
      })
      .catch(() => {
        setBackendStatus('Disconnected')
      })
  }, [])

  return (
    <div className="app">
      <nav>
        <h2>PlacementPilot.</h2>
        <span>AI Career Companion</span>
      </nav>

      <main>
        <p className="tag">YOUR CAREER, YOUR CONTROL</p>

        <h1>
          Prepare smarter.<br />
          <span>Get placed faster.</span>
        </h1>

        <p className="description">
          Your AI-powered platform for placement preparation,
          interview practice and career growth.
        </p>

        <button>Get Started →</button>

        <div className="features">
          <div>AI Interview Preparation</div>
          <div>DSA Practice</div>
          <div>Resume Analysis</div>
        </div>

        <div className="backend-status">
          <span className={backendStatus === 'Connected' ? 'online' : 'offline'}>
            ●
          </span>
          Backend: {backendStatus}
        </div>
      </main>
    </div>
  )
}

export default App
