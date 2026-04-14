const Detail = (props) => {

    const {
        weather,
    } = props

    const returnReg = (deg) => {
        if (deg >= 0 && deg < 22.5) return 'С';
        if (deg >= 22.5 && deg < 67.5) return 'СВ';
        if (deg >= 67.5 && deg < 112.5) return 'Е';
        if (deg >= 112.5 && deg < 157.5) return 'ЮВ';
        if (deg >= 157.5 && deg < 202.5) return 'Ю';
        if (deg >= 202.5 && deg < 247.5) return 'ЮЗ';
        if (deg >= 247.5 && deg < 292.5) return 'З';
        if (deg >= 292.5 && deg < 337.5) return 'СЗ';
        return 'С'
    }
    return (
        <section>
            <h2>Детали</h2>
            <table style={{ border: "1px solid black", borderCollapse: "collapse" }}>
                <tbody>
                    <tr>
                        <th>💧 Влажность</th>
                        <td>{weather.humidity}%</td>
                        <th>🌬️ Ветер</th>
                        <td>{weather.wind_speed} м/с {returnReg(weather.wind_deg)}</td>
                    </tr>
                    <tr>
                        <th>☀️ Восход</th>
                        <td>{new Date(weather.sunrise * 1000).toLocaleTimeString()}</td>
                        <th>🌙 Закат</th>
                        <td>{new Date(weather.sunset * 1000).toLocaleTimeString()}</td>
                    </tr>
                    <tr>
                        <th>📊 Давление</th>
                        <td>{Math.floor(weather.pressure * 0.75)} Мм рт. ст.</td>
                        <th>👁️ Видимость</th>
                        <td>{Math.floor(weather.visibility / 1000)} км</td>
                    </tr>
                </tbody>
            </table>

        </section>
    )
}

export default Detail