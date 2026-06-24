let todayImg = document.getElementById("apod-image");
let todayTitle = document.getElementById("apod-title");
let todayExp = document.getElementById("apod-explanation");
let todaytBtn = document.getElementById("today-btn");
let todayInSpaceSection = document.getElementById("today-in-space");
let lunchesBtn = document.getElementById("lunch-btn");
let launchesSection = document.getElementById("launches");
let planetsBtn = document.getElementById("planets-btn");
let planetsSection = document.getElementById("planets");

/****DISPLAY SECTIONS*****/

function showSection(sectionToShow) {
  launchesSection.classList.add("hidden");
  todayInSpaceSection.classList.add("hidden");
  planetsSection.classList.add("hidden");

  sectionToShow.classList.remove("hidden");
}
lunchesBtn.addEventListener("click", function (e) {
  e.preventDefault();
  showSection(launchesSection);
});

todaytBtn.addEventListener("click", function (e) {
  e.preventDefault();
  showSection(todayInSpaceSection);
});

planetsBtn.addEventListener("click", function (e) {
  e.preventDefault();
  showSection(planetsSection);
});
/**************ADD AND REMOVE ACTIVE STYLE************* */
let navLinks = document.querySelectorAll(".nav-link");

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function() {
    
    //  REMOVE ACTIVE CLASS FROM ALL BTNS
    for (let j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.remove("bg-blue-500/10", "text-blue-400");
      navLinks[j].classList.add("text-slate-300", "hover:bg-slate-800");
    }

        //ADD ACTIVE CLASS ON Clicked Btn
    this.classList.add("bg-blue-500/10", "text-blue-400");
    this.classList.remove("text-slate-300", "hover:bg-slate-800");
  });
}

/***************TODAY IN SPACE START***************/
// GET API FOR TODAY IN SPACE
async function getTodayInSpace() {
  try {
    let req = await fetch(
      "https://api.nasa.gov/planetary/apod?api_key=pJBWFHcZszlXmqoebSoJKtl9dMQ6ksgO4YgEV7Gm",
    );
    //check response done without any error
    if (!req.ok) {
      console.log("Api error : " + req.status);
      return;
    }
    let data = await req.json();
    displayToday(data);

    // console.log("Data", data);
  } catch (error) {
    console.log(error);
  }
}

getTodayInSpace();
// DISPLAY DATA FOR TODAY IN SPACE

function displayToday(data) {
  todayImg.src = data.url;
  todayTitle.textContent = data.title;
  todayExp.textContent = data.explanation;
  document.getElementById("apod-date").textContent = "Astronomy Picture of the Day - " + data.date;
  document.getElementById("apod-date-detail").textContent = data.date;
  document.getElementById("apod-date-info").textContent = data.date;
  document.getElementById("apod-media-type").textContent = data.media_type;
  document.getElementById("apod-copyright").textContent = data.copyright ? "© " + data.copyright : "© NASA";
}
/******************TODAY IN SPACE END********************** */

/***************** LAUNCHES SECTION START*************** */
// DATE AND TIME FORMAT FUNCTION
function formatDateTime(dateString) {
  let date = new Date(dateString);

  let formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  let formattedTime =
    date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }) + " UTC";

  return {
    date: formattedDate,
    time: formattedTime,
  };
}

//GET API FOR LUNCHES
let lunches = [];
async function getLunches() {
  try {
    let req = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
    );
    //check response done without  any error
    if (!req.ok) {
      console.log("Api error : " + req.status);
      return;
    }
    let response = await req.json();
    lunches = response.results; // arr of obj
    displayFeatured(lunches);
    displayLunches(lunches);

    // console.log("Response", response.results); // return arr of 10 objects
  } catch (error) {
    console.log(error);
  }
}

getLunches();

//STATIC LAUNCH CARD display
function displayLunches(lunches) {
  let box = "";

  for (let j = 0; j < lunches.length; j++) {
    //set date and time format
    let result = formatDateTime(lunches[j].net);
    box += ` <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
               <img src = "${lunches[j].image?.image_url || "assets/images/launch-placeholder.png"}"
               class = "w-full h-full object-cover"
               alt = "${lunches[j].name}">
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                      ${lunches[j].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                  ${lunches[j].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${lunches[j].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300" > ${result.date}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300" >${result.time}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">  ${
                      lunches[j].rocket.configuration.name
                    }</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${lunches[j].pad.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;
  }
  document.getElementById("launches-grid").innerHTML = box;
}
//STATIC FEATURED LAUNCH display
function displayFeatured(lunches) {
  let featured = lunches[0];
  let result = formatDateTime(featured.net);
  document.getElementById("featured-title").textContent = featured.name;
  document.getElementById("featured-company").textContent =
    featured.launch_service_provider.name;
  document.getElementById("featured-desc").textContent =
    featured.mission?.description;
  document.getElementById("featured-date").textContent = result.date;
  document.getElementById("featured-time").textContent = result.time;
  document.getElementById("featured-country").textContent =
    featured.pad.country.name;
  document.getElementById("featured-location").textContent =
    featured.pad.location.image.name;
  document.getElementById("launch-status").textContent = featured.status.abbrev;
  document.getElementById("rocket-config").textContent =
    featured.rocket.configuration.full_name;
  let featuredImage = document.getElementById("featured-img");
  featuredImage.src =
    featured.mission?.image?.image_url ||
    "assets/images/launch-placeholder.png";
}

/****************LUNCHES SECTION END*************** */
/****************PLANETS SECTION START*************** */
//GET API FOR PLANETS
let planetsArr = []
async function getPlanets() {
  try {
    let planetsReq= await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
     let planetsData = await planetsReq.json();
     planetsArr = planetsData.bodies

     displayPlanetDetails("earth");
     addPlanetlistener()
     console.log(planetsArr);
  } catch (error) {
    console.log(error);
  }
}
// clicked CARD
function addPlanetlistener(){
   let planetCards = document.querySelectorAll(".planet-card");
   for (let i = 0; i < planetCards.length; i++) {
     planetCards[i].addEventListener("click", function() {
    let planetId = this.dataset.planetId;
    //console.log(planetId);
    displayPlanetDetails(planetId);
  });
}
}
getPlanets()
//DISPLAY PLANETS DETAILS
function displayPlanetDetails(planetId) {
  let planet;

  for (let i = 0; i < planetsArr.length; i++) {
    if (planetsArr[i].englishName.toLowerCase() === planetId) {
      planet = planetsArr[i]; //arr of 8 objects
    }
  }

  if (!planet) return;

  document.getElementById("planet-detail-name").textContent = planet.englishName;
  document.getElementById("planet-detail-image").src = planet.image;
  document.getElementById("planet-radius").textContent = planet.meanRadius + " km";
  document.getElementById("planet-gravity").textContent = planet.gravity + " m/s²";
  document.getElementById("planet-density").textContent = planet.density + " g/cm³";
  document.getElementById("planet-moons").textContent = planet.moons ? planet.moons.length : 0;
  document.getElementById("planet-orbital-period").textContent = planet.sideralOrbit + " days";
  document.getElementById("planet-rotation").textContent = planet.sideralRotation + " hours";
  document.getElementById("planet-discoverer").textContent = planet.discoveredBy || "Known since antiquity";
  document.getElementById("planet-discovery-date").textContent = planet.discoveryDate || "Ancient";
  document.getElementById("planet-body-type").textContent = planet.bodyType;
  document.getElementById("planet-distance").textContent = planet.semimajorAxis + " km";
  document.getElementById("planet-perihelion").textContent = planet.perihelion + " km";
  document.getElementById("planet-aphelion").textContent = planet.aphelion + " km";
  document.getElementById("planet-eccentricity").textContent = planet.eccentricity;
  document.getElementById("planet-inclination").textContent = planet.inclination + "°";
  document.getElementById("planet-axial-tilt").textContent = planet.axialTilt + "°";
  document.getElementById("planet-temp").textContent = planet.avgTemp + " K";
  document.getElementById("planet-escape").textContent = planet.escape + " m/s";
  document.getElementById("planet-mass").textContent = planet.mass.massValue + " × 10^" + planet.mass.massExponent + " kg";
  document.getElementById("planet-volume").textContent = planet.vol.volValue + " × 10^" + planet.vol.volExponent + " km³";
  document.getElementById("planet-detail-description").textContent = planet.description;
}

/**************************END PLANETS SECTION************************ */ 