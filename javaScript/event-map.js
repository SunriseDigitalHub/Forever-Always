
// ======================================
// 1. WEDDING VENUE COORDINATES
// ======================================

const venueLocation = [
    5.01462504621641,
    6.814041668523523
];


// ======================================
// 2. SELECT HTML ELEMENTS
// ======================================

const openMapBtn = document.querySelectorAll(".open-map-btn");

const closeMapBtn = document.getElementById("close-map-btn");

const currentLocationBtn = document.getElementById("current-location-btn");

const mapContainer = document.getElementById("map-container");

const locationStatus = document.getElementById("location-status");

const distanceDisplay = document.getElementById("distance");

const durationDisplay = document.getElementById("duration");


// ======================================
// 3. CREATE THE MAP
// ======================================

const map = L.map("map").setView(venueLocation, 15);


// ======================================
// 4. LOAD OPENSTREETMAP TILES
// ======================================

L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: '&copy; OpenStreetMap contributors',

        maxZoom: 19
    }
).addTo(map);


// ======================================
// 5. ADD WEDDING VENUE MARKER
// ======================================

const venueMarker = L.marker(venueLocation).addTo(map);

venueMarker.bindPopup(
    "<b>Our Wedding Venue ❤️</b><br>Market Obelle, Port Harcourt"
);


// ======================================
// 6. CREATE VARIABLES FOR LOCATION
// ======================================

let userMarker = null;

let routeLayer = null;


// ======================================
// 7. OPEN THE MAP
// ======================================


// ======================================
// 7. OPEN THE MAP
// ======================================

// ======================================
// 7. OPEN THE MAP
// ======================================

// ======================================
// 7. OPEN THE MAP
// ======================================

openMapBtn.forEach(function(button) {

    button.addEventListener("click", function() {

        mapContainer.classList.add("active");

        // Tell Leaflet to recalculate the map size
        setTimeout(function() {

            map.invalidateSize();

        }, 100);

        // Scroll down to the map
        mapContainer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// ======================================
// 8. CLOSE THE MAP
// ======================================

closeMapBtn.addEventListener("click", function() {

    mapContainer.classList.remove("active");

});


// ======================================
// 9. FIND VISITOR'S CURRENT LOCATION
// ======================================

currentLocationBtn.addEventListener("click", function() {

    // Check if browser supports geolocation
    if (!navigator.geolocation) {

        locationStatus.textContent =
            "Your browser does not support location services.";

        return;

    }

    // Show loading message
    locationStatus.textContent =
        "Finding your current location...";

    currentLocationBtn.disabled = true;


    navigator.geolocation.getCurrentPosition(

        // SUCCESS CALLBACK
        function(position) {

            const userLatitude = position.coords.latitude;

            const userLongitude = position.coords.longitude;

            const userLocation = [
                userLatitude,
                userLongitude
            ];


            // Remove previous user marker
            if (userMarker !== null) {

                map.removeLayer(userMarker);

            }


            // Add new user marker
            userMarker = L.marker(userLocation).addTo(map);

            userMarker.bindPopup(
                "You are here 📍"
            ).openPopup();


            // Show user and wedding venue together
            const bounds = L.latLngBounds(
                userLocation,
                venueLocation
            );

            map.fitBounds(bounds, {
                padding: [50, 50],
                maxZoom: 15
            });


            // Display status
            locationStatus.textContent =
                "Your location has been found! Calculating your route...";


            // Calculate route
            getRoute(userLocation);


        },


        // ERROR CALLBACK
        function(error) {

            currentLocationBtn.disabled = false;

            if (error.code === 1) {

                locationStatus.textContent =
                    "Location permission was denied. Please allow location access in your browser.";

            } else if (error.code === 2) {

                locationStatus.textContent =
                    "Your current location could not be determined.";

            } else if (error.code === 3) {

                locationStatus.textContent =
                    "Location request timed out. Please try again.";

            } else {

                locationStatus.textContent =
                    "Something went wrong while finding your location.";

            }

        },

        // LOCATION SETTINGS
        {
            enableHighAccuracy: true,

            timeout: 15000,

            maximumAge: 0

        }

    );

});


// ======================================
// 10. CALCULATE ROAD ROUTE
// ======================================

async function getRoute(userLocation) {

    try {

        const start = userLocation[1] + "," + userLocation[0];

        const end = venueLocation[1] + "," + venueLocation[0];


        const routeURL =
            `https://router.project-osrm.org/route/v1/driving/${start};${end}?overview=full&geometries=geojson`;


        // Request route information
        const response = await fetch(routeURL);


        if (!response.ok) {

            throw new Error("Could not connect to the routing service.");

        }


        const data = await response.json();


        if (data.code !== "Ok" || !data.routes.length) {

            throw new Error("No driving route was found.");

        }


        const route = data.routes[0];


        // Remove previous route
        if (routeLayer !== null) {

            map.removeLayer(routeLayer);

        }


        // Draw the route on the map
        routeLayer = L.geoJSON(
            route.geometry,
            {
                style: {
                    color: "#B28A61",
                    weight: 6,
                    opacity: 0.85
                }
            }
        ).addTo(map);


        // Display route distance in kilometres
        const distanceInKm = (
            route.distance / 1000
        ).toFixed(1);


        // Display estimated journey time
        const durationInMinutes = Math.round(
            route.duration / 60
        );


        distanceDisplay.textContent =
            "Distance: " + distanceInKm + " km";


        durationDisplay.textContent =
            "Estimated driving time: " + durationInMinutes + " minutes";


        locationStatus.textContent =
            "Your route to our wedding venue is ready! ❤️";


        // Fit map to show entire route
        map.fitBounds(routeLayer.getBounds(), {
            padding: [40, 40]
        });


        currentLocationBtn.disabled = false;


    } catch (error) {

        console.error(error);

        locationStatus.textContent =
            "We found your location, but could not calculate the route. Please try again.";

        currentLocationBtn.disabled = false;

    }

}
