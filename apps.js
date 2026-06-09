//DOM Selection
const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector(".search-box button");


//Main workflow

async function handleweatherSearch(){
    const cityName = cityInput.value.trim();

    if(!cityName){
        alert("Enter city name...");
        return;
    }
    // const locationData = await getCoordinates(cityName);
    // if(locationData){
    //     const weatherData = await fetchingWeather(locationData.latitude, locationData.longitude);
    //     if(weatherData){
    //         displayWeather(locationData.displayName, weatherData);
    //         saveAndUpdateHistory(cityName);
    //         // displayWeather(cityName, weatherData);
    //         // saveAndUpdateHistory(cityName);
    //     }
    
try{
    //convert city -> coordinates
    const locationData = await getCoordinates(cityName);
    if(!locationData){
        return;
    }
    //get weatherData
    const weatherData = await fetchingWeather(
        locationData.latitude,
        locationData.longitude
    );
    //update UI
    displayWeather(
        locationData.displayName,
        weatherData
    );

    displayForecast(weatherData);

    //save history
    saveAndUpdateHistory(cityName);


    //clear input
    cityInput.value = "";
    
}
catch(error){
    console.error("Application Error: ", error);
    alert(
        "Something went wrong, Please try again."
    );
}
}


// Event Listeners
searchBtn.addEventListener('click', handleweatherSearch);

cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleweatherSearch();
    }
});

historyList.addEventListener('click', (e) => {
    if (e.target.classList.contains('history-Btn')) {
        cityInput.value = e.target.textContent;
        handleweatherSearch();
    }
});

// Initialization
function init() {
    const history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    renderHistoryUI(history);
}
init();