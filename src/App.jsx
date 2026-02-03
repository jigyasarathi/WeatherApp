import { useEffect, useState } from 'react'
import './App.css'
import Highlights from './Components/Highlights'
import Temperature from './Components/Temperature'

function App() {

  const [city, setCity] = useState("Mumbai")
  const [weatherData , setweatherData] = useState(null)
  const apiUrl = `https://api.weatherapi.com/v1/current.json?key=8deab55fd8ee49649d5115751263101&q=${city}&aqi=no`

  useEffect(() => {
    fetch(apiUrl)
    .then((res) => {
      if(!res.ok){
        throw new Error("error")
      }
      return res.json();
    })
    .then((data) => {
      console.log(data)
      setweatherData(data)
    })
    .catch((e) => {
      console.log(e)
    });
  },[city])

  return (
    <>
      <div className='bg-[#1f213a] h-screen flex justify-center align-top'>

        <div className='mt-40 w-1/5 h-1/3'>
          {weatherData && <Temperature
            setCity = {setCity}
            stats = {{
              temp : weatherData.current.temp_c,
              weather : weatherData.current.condition.text,
              isDay : weatherData.current.is_day,
              location : weatherData.location.name,
              time : weatherData.location.localtime
            }}
          />}
        </div>

        <div className='mt-40 w-1/3 h-1/3 grid grid-cols-2 gap-6'>
          <h2 className='text-slate-200 p-10 text-2xl col-span-2'>Today's Highlights</h2>
          {
            weatherData && 
            (
              <>
                <Highlights
                  stats = {{
                    title:"Wind Status",
                    value:weatherData.current.wind_mph,
                    unit:"mph",
                    direction:weatherData.current.wind_dir
                  }}
                />
                <Highlights
                  stats = {{
                    title:"Humidity",
                    value:weatherData.current.humidity,
                    unit:"%"
                  }}
                />
                <Highlights
                  stats = {{
                    title:"Visibilty",
                    value:weatherData.current.vis_miles,
                    unit:"miles"
                  }}
                />
                <Highlights
                  stats = {{
                    title:"Air Pressure",
                    value:weatherData.current.pressure_mb,
                    unit:"mb"
                  }}
                />
              </>
            )
          }
          
        </div>
      </div>
      
    </>
  )
}

export default App
