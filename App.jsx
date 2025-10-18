import React, { useState } from 'react'
import WeatherCard from './components/WeatherCard.jsx'

export default function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function fetchWeather() {
    if (!city) return setError('Enter city name')
    setError('')
    setLoading(true)
    setWeather(null)
    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`)
      if (!res.ok) {
        const t = await res.text()
        throw new Error(t || 'Error fetching')
      }
      const data = await res.json()
      setWeather(data)
    } catch (e) {
      setError(e.message || 'Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Weather Dashboard</h1>
      <div className="search">
        <input value={city} onChange={e => setCity(e.target.value)} placeholder="Enter city name (e.g., Hyderabad)" />
        <button onClick={fetchWeather}>Get</button>
      </div>
      {loading && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}
      {weather && <WeatherCard data={weather} />}
    </div>
  )
}
