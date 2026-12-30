
import { useState,useEffect} from 'react'
import Sidebar from './components/Sidebar'
import StatsCard from './components/StatsCard'
import './App.css'
import Profile from './components/Profile'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [backendStatus, setBackendStatus] = useState('Connecting...')

  const [backendMessage, setBackendMessage] = useState('')
  const stats = [
    {
      id: 1,
      title: 'DSA Problems Solved',
      value: '150',
      subtitle: 'Keep practising!'
    },
    {
      id: 2,
      title: 'Interviews Practised',
      value: '12',
      subtitle: 'Build confidence!'
    },
    {
      id: 3,
      title: 'Resume Score',
      value: '85%',
      subtitle: 'Improve your profile!'
    }
  ]


useEffect(() => {
  async function checkBackend() {
    try {
      const response = await fetch(
        'http://127.0.0.1:8000/health'
      );

      if (!response.ok) {
        throw new Error('Backend request failed');
      }

      const data = await response.json();

      setBackendStatus('Connected');
      setBackendMessage(data.message || data.project);

    } catch (error) {
      console.log(error);
      setBackendStatus('Disconnected');
    }
  }

  checkBackend();

}, []);


  return (
    <div className="dashboard">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">

        <h1>{activePage}</h1>

        {activePage === 'Dashboard' && (
          <>
            <p>Your placement preparation starts here.</p>

            <div className="stats-container">

              {stats.map((item) => (
                <StatsCard
                  key={item.id}
                  title={item.title}
                  value={item.value}
                  subtitle={item.subtitle}
                />
              ))}

            </div>
          </>
        )}

        {activePage === 'DSA Tracker' && (
          <h2>My DSA Journey</h2>
        )}

        {activePage === 'AI Interview' && (
          <h2>AI Interview Preparation</h2>
        )}

        {activePage === 'Resume Analysis' && (
          <h2>Resume Analysis</h2>
        )}

        {activePage === 'My Profile' && (
  <Profile />
)}

        {activePage === 'Progress' && (
          <h2>My Preparation Progress</h2>
        )}
      <div className="backend-status">
  Backend Status: {backendStatus}
  {backendMessage && ` — ${backendMessage}`}
</div>
      </main>
    </div>
  )
}

export default App
