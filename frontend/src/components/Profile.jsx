
import { useState } from 'react'
import './Profile.css'

function Profile() {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [college, setCollege] = useState('')
  const [branch, setBranch] = useState('CSE')
  const [year, setYear] = useState('2027')

async function handleSubmit(e) {
  e.preventDefault()

  const student = {
    name,
    email,
    college,
    branch,
    year
  }

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/profile',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(student)
      }
    )

    if (!response.ok) {
      throw new Error('Failed to submit profile')
    }

    const data = await response.json()

    console.log(data)
    alert('Profile sent to backend successfully!')

  } catch (error) {
    console.log(error)
    alert('Something went wrong!')
  }
}

  return (
    <div className="profile-container">

      <h2>Student Profile</h2>
      <p>Enter your details to personalise your preparation.</p>

      <form onSubmit={handleSubmit}>

        <label>Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />

        <label>College</label>
        <input
          type="text"
          value={college}
          onChange={(e) => setCollege(e.target.value)}
          placeholder="Enter your college"
          required
        />

        <label>Branch</label>
        <select
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
        >
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="ME">ME</option>
        </select>

        <label>Graduation Year</label>
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          <option value="2027">2027</option>
          <option value="2028">2028</option>
          <option value="2029">2029</option>
          <option value="2030">2030</option>
        </select>

        <button type="submit">Save Profile</button>

      </form>
    </div>
  )
}

export default Profile
