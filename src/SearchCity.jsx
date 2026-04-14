import React from "react"


const SearchCity = (props) => {
    const {
        SearchCityForm,
        setCity,
        city
    } = props

    const onSubmit = (event) => {
        event.preventDefault()
        SearchCityForm(city)
    }

    return (
        <section>
            <h2>Местоположение</h2>
            <form onSubmit={onSubmit}>
                <label>Город:</label>
                <input
                    type="text"
                    id="city"
                    name="city"
                    placeholder="Введите название города"
                    value={city}
                    onInput={(event) => setCity(event.target.value)} />
                <button type="submit">🔍 Найти</button>
            </form>
        </section>
    )
}

export default SearchCity