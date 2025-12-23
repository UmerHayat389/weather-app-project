import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import search_icons from '../assets/search.png'
import clear_icons from '../assets/clear.png'
import cloud_icons from '../assets/cloud.png'
import drizzle_icons from '../assets/drizzle.png'
import humidity_icons from '../assets/humidity.png'
import rain_icons from '../assets/rain.png'
import snow_icons from '../assets/snow.png'
import wind_icons from '../assets/wind.png'

const Weather = () => {

    const inputRef= useRef()

    const [weatherData, setWeatherData] = useState(false);

    const allIcons = {
        "01d": clear_icons,
        "01n": clear_icons,
        "02d": cloud_icons,
        "02n": cloud_icons,
        "03d": cloud_icons,
        "03n": cloud_icons,
        "04d": drizzle_icons,
        "04n": drizzle_icons,
        "09d": rain_icons,
        "09n": rain_icons,
        "10d": rain_icons,
        "10n": rain_icons,
        "13d": snow_icons,
        "13n": snow_icons,
    }

    const search = async (city)=>{
 
        if(city === ""){
            alert("Enter The City Name");
            return;
        }

    

        try {
             
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
            const response = await fetch(url);
            const data = await response.json();

            if(!response.ok){
                alert("Please Enter Correct City Name");
                return;
            }

            console.log(data);
            const icon = allIcons[data.weather[0].icon] || clear_icons;
            setWeatherData({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature:Math.floor(data.main.temp),
                location: data.name,
                icon:icon
            })

        } catch (error) {
            setWeatherData(false);
            console.error("Error In Fetching Data Through API")
        }
    }


      useEffect(()=>{
        search("London");
      },[])






  return (
    <div className='weather'>
        <div className='search-bar'>
            <input ref={inputRef} type="text" placeholder='Search' />
            <img src={search_icons} alt=""  onClick={()=>search(inputRef.current.value)}/>
        </div>
    
    {weatherData?<>
    
    <img src={weatherData.icon} alt="" className='clear-icons'/>
        <p className='temperature'>{weatherData.temperature}°C</p>
        <p className='city'>{weatherData.location}</p>
        <div className="weather-info">
            <div className="col">
                <img src={humidity_icons} alt="" />
                <div>
                    <p>{weatherData.humidity} %</p>
                    <span>Humidity</span>
                </div>   
            </div>
               <div className="col">
                <img src={wind_icons} alt="" />
                <div>
                    <p>{weatherData.windSpeed} km/h</p>
                    <span>Wind Speed</span>
                </div>   
            </div>
        </div>
    
    </> : <></>}
    </div>
  )
}

export default Weather