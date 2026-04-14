import React, { useState, useEffect } from "react"
import SearchCity from "./SearchCity"
import Header from "./header"
import Weather from "./WeatherNow"
import Detail from "./detail"


function App() {
   
  const [city, setCity] = useState('Уфа')
  const [queryCity, setQueryCity] = useState('Уфа')
  const [temp, setTemp] = useState('')
  const [tempFeel, setTempFeel] = useState('')
  
  const [weather, setWeather] = useState({
    currentWeather: null, 
    weatherIcon: null,
    humidity: null, 
    sunrise: null,
    sunset: null,
    pressure: null,
    wind_speed: null,
    wind_deg: null,
    visibility: null,
  })
  

  const SearchCityForm = (cityValue) => {
    setQueryCity(cityValue[0].toUpperCase() + cityValue.slice(1))
  }

  useEffect (() => {
    if(!queryCity) return;
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${queryCity}&appid=2f5b817ece2f5a7afcf7ddb969b4db1c&units=metric&lang=ru`)
      .then((res) => res.json())
      .then((data) => {
        setTemp(data.main.temp);
        setTempFeel(data.main.feels_like);
        setWeather({
          currentWeather: data.weather[0].description,
          humidity: data.main.humidity,
          sunrise: data.sys.sunrise,
          sunset: data.sys.sunset,
          pressure: data.main.pressure,
          wind_speed: data.wind.speed,
          wind_deg: data.wind.deg,
          visibility: data.visibility,
          weatherIcon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
        })
      })
  }, [queryCity])

  

  return (
    <div>
  <Header/>

  <SearchCity 
  SearchCityForm = {SearchCityForm}
  city = {city}
  setCity = {setCity}
  />

  <Weather
  queryCity = {queryCity}
  tempFeel = {tempFeel}
  temp = {temp}
  weather = {weather}
  />

  <Detail
  weather = {weather}
  />
  </div>
  )
}

export default App
