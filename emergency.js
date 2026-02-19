document.addEventListener("DOMContentLoaded", () => {

    const searchBtn = document.getElementById("searchBtn");
    const findMeBtn = document.getElementById("findMeBtn");
    const resultsDiv = document.getElementById("results");

    let userLocation = null;

    function getDonors() {
        return JSON.parse(localStorage.getItem("blood_donors")) || [];
    }

    /* ======================
       DISTANCE CALCULATION
       ====================== */

    function calculateDistance(lat1, lon1, lat2, lon2) {

        const R = 6371; // km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;

        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) *
            Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    /* ======================
       SEARCH FUNCTION
       ====================== */

    function searchDonors() {

        const blood = document.getElementById("searchBlood").value;
        const city = document.getElementById("searchCity").value.toLowerCase();

        let donors = getDonors().filter(d => d.available);

        if (blood) {
            donors = donors.filter(d => d.bloodGroup === blood);
        }

        if (city) {
            donors = donors.filter(d => d.city.toLowerCase().includes(city));
        }

        if (userLocation) {
            donors.forEach(d => {
                if (d.lat && d.lng) {
                    d.distance = calculateDistance(
                        userLocation.lat,
                        userLocation.lng,
                        parseFloat(d.lat),
                        parseFloat(d.lng)
                    );
                } else {
                    d.distance = 9999;
                }
            });

            donors.sort((a, b) => a.distance - b.distance);
        }

        renderResults(donors);
    }

    /* ======================
       RENDER RESULTS
       ====================== */

    function renderResults(donors) {

        resultsDiv.innerHTML = "";

        if (donors.length === 0) {
            resultsDiv.innerHTML = "<p style='color:#aaa;'>No matching donors found.</p>";
            return;
        }

        donors.forEach(d => {

            const priority = d.bloodGroup === "O-" 
                ? "<span style='color:#ff4d4d;'>HIGH PRIORITY</span>" 
                : "";

            const distanceText = d.distance
                ? `<small>Distance: ${d.distance.toFixed(2)} km</small><br>`
                : "";

            const div = document.createElement("div");
            div.className = "donor-item";

            div.innerHTML = `
                <h4>${d.name} (${d.bloodGroup}) ${priority}</h4>
                <small>📍 ${d.city}, ${d.area}</small><br>
                ${distanceText}
                <small>📞 ${d.phone}</small>
            `;

            resultsDiv.appendChild(div);
        });
    }

    /* ======================
       GET USER LOCATION
       ====================== */

    if (findMeBtn) {
        findMeBtn.addEventListener("click", () => {

            if (!navigator.geolocation) {
                alert("Geolocation not supported.");
                return;
            }

            findMeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

            navigator.geolocation.getCurrentPosition(
                (position) => {

                    userLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };

                    findMeBtn.innerHTML = '<i class="fa-solid fa-check"></i>';

                    setTimeout(() => {
                        findMeBtn.innerHTML =
                            '<i class="fa-solid fa-location-crosshairs"></i>';
                    }, 1500);

                    searchDonors();
                },
                () => {
                    alert("Location permission denied.");
                }
            );
        });
    }

    searchBtn.addEventListener("click", searchDonors);

});
