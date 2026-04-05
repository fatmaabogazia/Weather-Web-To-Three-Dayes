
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
let tempratureCountryTwoMax = document.querySelector(".tempratureCountryTwoMax");
let tempratureCountryTwoMin = document.querySelector(".tempratureCountryTwoMin");
let tempratureCountryThreeMax = document.querySelector(".tempratureCountryThreeMax");
let tempratureCountryThreeMin = document.querySelector(".tempratureCountryThreeMin");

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

// for menue nav link in small screens
let navIconResposive = document.querySelector(".nav-icon-resposive");
let drowpDownMenue = document.querySelector("#drowpDownMenue");

// view home and contact part
let myContant = document.getElementById("myContant")
let partHomeNavLink = document.querySelector(".partHomeNavLink");
let partContactNavLink = document.querySelector(".partContactNavLink");
let partHomeNavLinkAnchor = document.querySelector(".partHomeNavLinkAnchor");
let partContactNavLinkAnchor = document.querySelector(".partContactNavLinkAnchor");

// view home and contact part IN Mobile
let partHomeNavLinkMobile = document.querySelector(".partHomeNavLinkMobile");
let partContactNavLinkMobile = document.querySelector(".partContactNavLinkMobile");
let partHomeNavLinkAnchorMobile = document.querySelector(".partHomeNavLinkAnchorMobile");
let partContactNavLinkAnchorMobile = document.querySelector(".partContactNavLinkAnchorMobile");

let HomeCartona = `
      <div class="headerForImage py-5 bg-black" style="background-image: url('Images/banner.png');">
            <div class="container-md">
                <div class=" my-5 position-relative">
                    <input type="text" class="form-control rounded-5 inputCountry" placeholder="Find Your Location..."
                        aria-label="Recipient’s username" aria-describedby="button-addon2">
                    <button class="border-0 rounded-5 position-absolute inputButton" type="button"
                        id="button-addon2">Find</button>
                </div>
            </div>

            <div class="weatherDayes position-relative">
                <div class="container-md contaiCards">
                    <div class="row rounded-3 g-0 overflow-hidden">
                        <div class="col-12 col-lg-4">
                            <div class="card cardLeft">
                                <div class="card-header d-flex justify-content-between">
                                    <div class="dayName dayNameThis">Sunday</div>
                                    <div class="dayDate dayDateDayMonth">2November</div>
                                </div>
                                <div class="card-body py-4">
                                    <div class="card-title nameCountry">Cairo</div>
                                    <div class="temperatureNum tempratureCountry">25.36^C</div>
                                    <img src="Images/116.png" alt="sun with cloud" class="caseImageOfDay imageDayOne">
                                    <p class="card-text anySmallFont textDayOne">Partly cloudy</p>
                                    <div class="infoAboutTemp d-flex gap-5">
                                        <span> <img src="Images/icon-umberella.png" alt="umberella"> 20%</span>
                                        <span> <img src="Images/icon-wind.png" alt="umberella"> 18Km/h</span>
                                        <span> <img src="Images/icon-compass.png" alt="umberella"> East</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-12 col-lg-4">
                            <div class="card cardCenter text-center h-100">
                                <div class="card-header ">
                                    <div class="dayName dayNameTomorrow">Monday</div>
                                </div>
                                <div class="card-body py-4">
                                    <img src="Images/116.png" alt="sun with cloud"
                                        class="caseImageOfDay py-2 imageDayTwo">
                                    <div class="temperatureNumForOtherday pt-3 tempratureCountryTwo">25.36^C</div>
                                    <div class="temperatureNumForOtherday2 anySmallFont">25.36^C</div>
                                    <p class="card-text pt-4 textDayTwo">Patchy rain nearby </p>
                                </div>
                            </div>
                        </div>

                        <div class="col-12 col-lg-4">
                            <div class="card cardRight text-center h-100">
                                <div class="card-header ">
                                    <div class="dayName dayNameAfterTomorrow">Tuesday</div>
                                </div>
                                <div class="card-body py-4">
                                    <img src="Images/113.png" alt="sun with cloud"
                                        class="caseImageOfDay py-2 imageDayThree">
                                    <div class="temperatureNumForOtherday pt-3 tempratureCountryThree">25.36^C</div>
                                    <div class="temperatureNumForOtherday2 anySmallFont">25.36^C</div>
                                    <p class="card-text pt-4 textDayThree">Sunny </p>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>

        </div>
`

let ContactCartona = `
          <div class="contactDiv ">
            <div
                class="container-md w-md-75 p-4 rounded-5 headerDivContact d-flex align-content-center align-items-center gap-3 ">
                <a href="" id="backToHomePart">Home <i class="fa-solid fa-arrow-right-long ps-2"></i></a>
                <p class="mb-0 text-white">Contact</p>
            </div>

            <div class="container-md w-md-75 p-4 ">
                <div class="row">
                    <div class="col-lg rounded-3 d-flex left-side-contact flex-column p-0 mt-5">
                        <div class="left-side-contact-top m-0"></div>
                        <div class="m-4">
                            <div class="d-flex ">
                                <img src="Images/icon-marker@2x.png" alt="Location"
                                    class="left-side-contact-image1 me-3" />
                                <p class="left-side-contact-p1 d-inline-block">Company Name INC.<br />2803 Avenue
                                    Street, Los Angeles</p>
                            </div>
                            <div class=" ">
                                <img src="Images/icon-phone@2x.png" alt="phone" class="left-side-contact-image2" />
                                <span class="left-side-contact-p1 me-3">+1 800 314 235</span>
                                <img src="Images/icon-envelope@2x.png" alt="email" class="left-side-contact-image3" />
                                <span class="left-side-contact-p1">contact@companyname.com</span>
                            </div>
                        </div>

                    </div>

                    <div class="col-lg-6 mt-3 mt-lg-5">
                        <h2>Contact us</h2>
                        <p class="right-side-contact-p">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Commodi consectetur inventore
                            ducimus, facilis, numquam id soluta omnis eius recusandae nesciunt vero repellat harum cum.
                            Nisi facilis odit hic, ipsum sed!</p>
                        <form>
                            <div class="d-lg-flex gap-2 mb-lg-3">
                                <input type="text" placeholder="Your Name..."
                                    class="bg-transparent input-contact w-100 w-lg-50 mb-2 mb-lg-0 p-3 rounded-5 ">
                                <input type="email" placeholder="Email Address..."
                                    class="bg-transparent input-contact w-100 w-lg-50 mb-2 mb-lg-0 p-3 rounded-5 ">
                            </div>
                            <div class="d-lg-flex gap-2 mb-lg-3">
                                <input type="text" placeholder="Company Name..."
                                    class="bg-transparent input-contact w-100 w-lg-50 mb-2 mb-lg-0 p-3 rounded-5 ">
                                <input type="url" placeholder="Website..."
                                    class="bg-transparent input-contact w-100 w-lg-50 mb-2 mb-lg-0 p-3 rounded-5 ">
                            </div>
                            <textarea placeholder="Message..." class="bg-transparent w-100 rounded-4 p-2" rows="5" ></textarea>
                            <button type="submit" class="right-side-contact-button rounded-5 px-3 py-2 d-flex ms-auto border-0 text-white">Submit </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
`

let searchValue = [];


partContactNavLink.addEventListener("click", function (e) {
    e.preventDefault();
    partContactNavLinkAnchor.classList.add("active");
    partHomeNavLinkAnchor.classList.remove("active");

    document.getElementById("myContant").innerHTML = ContactCartona;

    let backToHomePart = document.querySelector("#backToHomePart");

    backToHomePart.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.reload();
        partContactNavLinkAnchor.classList.remove("active");
        partHomeNavLinkAnchor.classList.add("active");

        document.getElementById("myContant").innerHTML = HomeCartona;
    })

})

partContactNavLinkMobile.addEventListener("click", function (e) {
    e.preventDefault();
    partContactNavLinkAnchorMobile.classList.add("active");
    partHomeNavLinkAnchorMobile.classList.remove("active");

    document.getElementById("myContant").innerHTML = ContactCartona;

    let backToHomePartMobile = document.querySelector("#backToHomePart");

    backToHomePartMobile.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.reload();
        partContactNavLinkAnchorMobile.classList.remove("active");
        partHomeNavLinkAnchorMobile.classList.add("active");

        document.getElementById("myContant").innerHTML = HomeCartona;
    })

})


partHomeNavLink.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.reload();
    partContactNavLinkAnchor.classList.remove("active");
    partHomeNavLinkAnchor.classList.add("active");

    document.getElementById("myContant").innerHTML = HomeCartona;
})

partHomeNavLinkMobile.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.reload();
    partContactNavLinkAnchorMobile.classList.remove("active");
    partHomeNavLinkAnchorMobile.classList.add("active");

    document.getElementById("myContant").innerHTML = HomeCartona;
})



const today = new Date();
//           علشان يجيب الاسم كامل مش اختصار للاسم     علشان يكون انجليزي      علشان تحول لاسم اليوم        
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


window.onload = function () {
    getLocation();
};

function getLocation() {
    if (!navigator.geolocation) {
        document.getElementById("result").innerText =
            "Geolocation not supported";
        return;
    }

    navigator.geolocation.getCurrentPosition(successCallback, errorCallback);
}

function successCallback(position) {
    let lat = position.coords.latitude;
    let lon = position.coords.longitude;
    // console.log(lat, lon);

    getWeatherData(lat, lon);
}

function errorCallback() {
    window.alert("You Must Allow Location , To Get Your Location");
}

async function getWeatherData(lat, lon) {
    let url = `https://api.weatherapi.com/v1/forecast.json?key=8e7f042c078b42e1a7e185657250211&q=${lat},${lon}&days=3&aqi=no&alerts=no`;

    let currentCity = await (await fetch(url)).json()

    // console.log(currentCity);

    // console.log(currentCity.location.name);
    nameCountry.innerHTML = currentCity.location.name;
    tempratureCountry.innerHTML = `${currentCity.current.temp_c}^C`;
    tempratureCountryTwoMax.innerHTML = `${currentCity.forecast.forecastday[1].day.maxtemp_c}^C`;
    tempratureCountryTwoMin.innerHTML = `${currentCity.forecast.forecastday[1].day.mintemp_c}^C`;
    tempratureCountryThreeMax.innerHTML = `${currentCity.forecast.forecastday[2].day.maxtemp_c}^C`;
    tempratureCountryThreeMin.innerHTML = `${currentCity.forecast.forecastday[2].day.mintemp_c}^C`;

    textDayOne.innerHTML = currentCity.current.condition.text;
    textDayTwo.innerHTML = currentCity.forecast.forecastday[1].day.condition.text;
    textDayThree.innerHTML = currentCity.forecast.forecastday[2].day.condition.text;

    imageDayOne.setAttribute("src", `${currentCity.current.condition.icon}`);
    imageDayTwo.setAttribute("src", `${currentCity.forecast.forecastday[1].day.condition.icon}`);
    imageDayThree.setAttribute("src", `${currentCity.forecast.forecastday[2].day.condition.icon}`);
}


inputCountryInput.addEventListener("input", async function () {
    searchValue = inputCountryInput.value;

    var tempResult = await (await fetch(`https://api.weatherapi.com/v1/forecast.json?key=8e7f042c078b42e1a7e185657250211&q=${searchValue}&days=3&aqi=no&alerts=no`)).json()

    // console.log(tempResult);

    // console.log(tempResult.location.name);
    nameCountry.innerHTML = tempResult.location.name;
    tempratureCountry.innerHTML = `${tempResult.current.temp_c}^C`;
    tempratureCountryTwoMax.innerHTML = `${tempResult.forecast.forecastday[1].day.maxtemp_c}^C`;
    tempratureCountryTwoMin.innerHTML = `${tempResult.forecast.forecastday[1].day.mintemp_c}^C`;
    tempratureCountryThreeMax.innerHTML = `${tempResult.forecast.forecastday[2].day.maxtemp_c}^C`;
    tempratureCountryThreeMin.innerHTML = `${tempResult.forecast.forecastday[2].day.mintemp_c}^C`;

    textDayOne.innerHTML = tempResult.current.condition.text;
    textDayTwo.innerHTML = tempResult.forecast.forecastday[1].day.condition.text;
    textDayThree.innerHTML = tempResult.forecast.forecastday[2].day.condition.text;

    imageDayOne.setAttribute("src", `${tempResult.current.condition.icon}`);
    imageDayTwo.setAttribute("src", `${tempResult.forecast.forecastday[1].day.condition.icon}`);
    imageDayThree.setAttribute("src", `${tempResult.forecast.forecastday[2].day.condition.icon}`);

})


navIconResposive.addEventListener("click", function () {
    if (drowpDownMenue.style.display === "flex") {
        drowpDownMenue.style.display = "none"
    } else {
        drowpDownMenue.style.display = "flex"
    }
})






