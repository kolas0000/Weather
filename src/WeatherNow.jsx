const Weather = (props) => {
    const{
        queryCity,
        temp, 
        tempFeel, 
        weather, 

    } = props
    return (
        <section>
        <h2>Сейчас</h2>

        <div>
            <span style={{ fontSize: "2em" }}>{Math.floor(temp)}°C</span>
            <span>ощущается как {Math.floor(tempFeel)}°C</span>
        </div>
        <div>
            <span><img src={weather.weatherIcon} alt="Погода"/>{weather.currentWeather}</span>
        </div>
        <div>
            <span>📍{queryCity}</span>
        </div>
    </section>

    )
}

export default Weather