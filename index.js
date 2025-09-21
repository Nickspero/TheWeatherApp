const dataSection = document.querySelector(".data")
const apiKey = 'd1d56c4215914deee0df9eaa885e26da'
let city, state, country 



function submitForm(event) {
    event.preventDefault(); // Prevent the page from refreshing

    const form = event.target; // The form that was submitted

    city = form.city.value;
    state = form.state.value;
    country = form.country.value;

  getData()
  return(dataSection.innerHTML=`<p>Loading...</p>`)
}

async function getLocation() {
    const locResponse = await fetch(`http://api.openweathermap.org/geo/1.0/direct?q=${city},${state},${country}&limit=5&appid=${apiKey}`)
    const locData = await locResponse.json()
    let lat = locData[0].lat
    let long = locData[0].lon
    return{lat, long}
}


async function getData() {

    const {lat, long} = await getLocation()
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${apiKey}`)
    const data = await response.json()

    let tempMax = convertKtoF(data.main.temp_max).toFixed(1)
    let tempMin = convertKtoF(data.main.temp_min).toFixed(1)
    let tempFeel = convertKtoF(data.main.feels_like).toFixed(1)
    let sunrise = new Date (data.sys.sunrise * 1000)
    let sunset = new Date (data.sys.sunset * 1000)
    let visibility = data.visibility
    let speed = (data.wind.speed * 2.23694).toFixed(1)
    let humidity = data.main.humidity
    let pressure = data.main.pressure

    function convertKtoF(tempFromData) {
        return ((tempFromData-273.15)*1.8+32)
    }

    function visibilityConvert(visFromData) {
        if (visFromData >= 10000) {return 'Very Clear!'}
        else if (visFromData < 9500) {return 'Clear'}
        else if (visFromData < 8000) {return 'Moderate'}
        else if (visFromData < 5000) {return 'Poor'}
        else if (visFromData < 1000) {return 'Very Poor'}
    }

    function humidityConvert(humfromData) {
        if (humfromData >= 70) {return 'Muggy!'}
        else if (humfromData < 70) {return 'Moderate'}
        else if (humfromData < 30) {return 'Dry'}
    }

    function pressureConvert(presFromData) {
        if (presFromData >= 1015) {return 'High Pressure'}
        if (presFromData < 1015) {return 'Normal Pressure'}
        if (presFromData < 1000) {return 'Low Pressure'}
    }
    

    return (
        setTimeout (()=> {
        data? (dataSection.innerHTML =`
        <h2>Today's Weather in ${data.name}, ${state.toUpperCase()}</h2>
          <div class="lat-long">
            <p>Weather : ${data.weather[0].main} - ${data.weather[0].description}</p>
          </div>
          <div class="temperature">
            <h3>Temperture</h3>
            <p>Feels Like : ${tempFeel}&deg;F</p>
            <p>Today's High : ${tempMax}&deg;F</p>
            <p>Today's Low : ${tempMin}&deg;F</p>
          </div>
          <div class="conditions">
            <h3>Conditions</h3>
            <p>Cloud Coverage : ${data.clouds.all}%</p>
            <p>Visibility : ${visibilityConvert(visibility)}</p>
            <p>Wind Speed : ${(speed * 2.23694).toFixed(1)} mph</p>
            <p>Humidity : ${humidityConvert(humidity)}</p>
            <p>Pressure : ${pressureConvert(pressure)}</p>
          </div>
          <div class="sun">
            <h3>Sun</h3>
            <p>Sunrise : ${sunrise.toLocaleTimeString()}</p>
            <p>Sunset : ${sunset.toLocaleTimeString()}</p>
          </div>`) : dataSection.innerHTML =`<p>Something Went Wrong! Try Again Later.</p>` }, 2000)
    )
}



