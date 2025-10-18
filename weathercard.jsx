import React from 'react'

export default function WeatherCard({ data }) {
  const iconUrl = data.icon ? `https://openweathermap.org/img/wn/${data.icon}@2x.png` : ''
  return (
    <div className="card" style={{marginTop:16}}>
      <div className="row">
        <div>
          <div style={{fontSize:20, fontWeight:600}}>{data.city}, {data.country}</div>
          <div className="muted">{data.description}</div>
        </div>
        {iconUrl && <img src={iconUrl} alt="icon" />}
      </div>
      <div style={{display:'flex', alignItems:'center', gap:20, marginTop:12}}>
        <div className="temp">{Math.round(data.temp)}°C</div>
        <div>
          <div className="muted">Feels: {Math.round(data.feels_like)}°C</div>
          <div className="muted">Humidity: {data.humidity}%</div>
        </div>
      </div>
    </div>
  )
}
