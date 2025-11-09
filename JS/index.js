
// key ==>   8e7f042c078b42e1a7e185657250211

//api ==>  http://api.weatherapi.com/v1/search.json?key=<YOUR_API_KEY>&q=lond

// http://api.weatherapi.com/v1/search.json?key=8e7f042c078b42e1a7e185657250211&q=lond

//  https://api.weatherapi.com/v1/forecast.json?key=YOUR_API_KEY&q=LOCATION&days=NUMBER_OF_DAYS&aqi=OPTION&alerts=OPTION

//  https://api.weatherapi.com/v1/forecast.json?key=8e7f042c078b42e1a7e185657250211&q=lond&days=3&aqi=yes&alerts=yes

//https://api.weatherapi.com/v1/forecast.json?key=8e7f042c078b42e1a7e185657250211&q=lond&days=3&aqi=no&alerts=no


let inputCountryInput = document.querySelector(".inputCountry");

let nameCountry = document.querySelector(".nameCountry");

//temprature
let tempratureCountry = document.querySelector(".tempratureCountry");
let tempratureCountryTwo = document.querySelector(".tempratureCountryTwo");
let tempratureCountryThree = document.querySelector(".tempratureCountryThree");

//text
let textDayOne = document.querySelector(".textDayOne");
let textDayTwo = document.querySelector(".textDayTwo");
let textDayThree = document.querySelector(".textDayThree");

//Image
let imageDayOne = document.querySelector(".imageDayOne");
let imageDayTwo = document.querySelector(".imageDayTwo");
let imageDayThree = document.querySelector(".imageDayThree");

//DayesName and date
let dayNameThis = document.querySelector(".dayNameThis");
let dayNameTomorrow = document.querySelector(".dayNameTomorrow");
let dayNameAfterTomorrow = document.querySelector(".dayNameAfterTomorrow");
let dayDateDayMonth = document.querySelector(".dayDateDayMonth");


let searchValue = [];


const today = new Date();

dayNameThis.innerHTML = today.toLocaleDateString('en-US', { weekday: 'long' });

const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
// get tomorrow's day name
const tomorrowName = tomorrow.toLocaleDateString('en-US', { weekday: 'long' });
dayNameTomorrow.innerHTML = tomorrowName;


const afterTomorrow = new Date(today);
afterTomorrow.setDate(today.getDate() + 2);
// get afterTomorrow's day name
const afterTomorrowName = afterTomorrow.toLocaleDateString('en-US', { weekday: 'long' });
dayNameAfterTomorrow.innerHTML = afterTomorrowName;


const monthName = today.toLocaleDateString('en-US', { month: 'long' });
// Get day of the month
const dayNumber = today.getDate();
dayDateDayMonth.innerHTML = dayNumber + monthName


inputCountryInput.addEventListener("input", async function () {
    searchValue = inputCountryInput.value;

    var tempResult = await (await fetch(`https://api.weatherapi.com/v1/forecast.json?key=8e7f042c078b42e1a7e185657250211&q=${searchValue}&days=3&aqi=no&alerts=no`)).json()

    console.log(tempResult);

    console.log(tempResult.location.name);
    nameCountry.innerHTML = tempResult.location.name;
    tempratureCountry.innerHTML = `${tempResult.current.temp_c}^C`;
    tempratureCountryTwo.innerHTML = `${tempResult.forecast.forecastday[1].day.avgtemp_c}^C`;
    tempratureCountryThree.innerHTML = `${tempResult.forecast.forecastday[2].day.avgtemp_c}^C`;



    textDayOne.innerHTML = tempResult.current.condition.text;
    textDayTwo.innerHTML = tempResult.forecast.forecastday[1].day.condition.text;
    textDayThree.innerHTML = tempResult.forecast.forecastday[2].day.condition.text;

    imageDayOne.setAttribute("src", `${tempResult.current.condition.icon}`);
    imageDayTwo.setAttribute("src", `${tempResult.forecast.forecastday[1].day.condition.icon}`);
    imageDayThree.setAttribute("src", `${tempResult.forecast.forecastday[2].day.condition.icon}`);

})








