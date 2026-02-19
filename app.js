/* ==============================
   BLOOD SPLATTER - COMPLETE SYSTEM
   ============================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================
       LOCAL STORAGE METHODS
    ====================== */

    function getDonors() {
        return JSON.parse(localStorage.getItem("blood_donors")) || [];
    }

    function saveDonors(donors) {
        localStorage.setItem("blood_donors", JSON.stringify(donors));
    }

    /* ======================
       DASHBOARD UPDATE
    ====================== */

    function updateDashboard() {

        const donors = getDonors();

        if (!document.getElementById("totalDonors")) return;

        document.getElementById("totalDonors").textContent = donors.length;

        const available = donors.filter(d => d.available);
        document.getElementById("availableDonors").textContent = available.length;

        const highPriority = donors.filter(d => d.bloodGroup === "O-");
        document.getElementById("highPriority").textContent = highPriority.length;

        const eligible = donors.filter(d => {
            const age = parseInt(d.age);
            const systolic = parseInt(d.bp.split("/")[0]);

            return age >= 18 && age <= 60 &&
                   systolic >= 90 && systolic <= 140;
        });

        document.getElementById("eligibleDonors").textContent = eligible.length;

        const groups = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];

        groups.forEach(group => {
            const count = donors.filter(d => d.bloodGroup === group).length;
            const el = document.getElementById(group);
            if (el) el.textContent = count + " donors";
        });
    }

    /* ======================
       DONOR FORM
    ====================== */

    const donorForm = document.getElementById("donorForm");
    const donorList = document.getElementById("donorList");
    const donorCount = document.getElementById("donorCount");
    const getLocationBtn = document.getElementById("getLocationBtn");

    function renderDonors() {

        if (!donorList) return;

        const donors = getDonors();

        donorList.innerHTML = "";
        donorCount.textContent = donors.length;

        donors.forEach((donor, index) => {

            const div = document.createElement("div");
            div.className = "donor-item";

            div.innerHTML = `
                <h4>${donor.name} (${donor.bloodGroup})</h4>
                <small>${donor.city}, ${donor.area}</small><br>
                <small>Available: ${donor.available ? "Yes" : "No"}</small>
                <br><br>
                <button onclick="deleteDonor(${index})">Delete</button>
            `;

            donorList.appendChild(div);
        });
    }

    if (donorForm) {
        donorForm.addEventListener("submit", function(e) {
            e.preventDefault();

            const donor = {
                name: document.getElementById("name").value.trim(),
                phone: document.getElementById("phone").value.trim(),
                age: document.getElementById("age").value,
                bloodGroup: document.getElementById("bloodGroup").value,
                city: document.getElementById("city").value,
                area: document.getElementById("area").value,
                lat: document.getElementById("lat").value,
                lng: document.getElementById("lng").value,
                bp: document.getElementById("bp").value,
                lastDonation: document.getElementById("lastDonation").value,
                available: document.getElementById("available").checked
            };

            const donors = getDonors();
            donors.push(donor);
            saveDonors(donors);

            donorForm.reset();
            renderDonors();
            updateDashboard();  // 🔥 important

            alert("Donor Registered Successfully 💉");
        });
    }

    window.deleteDonor = function(index) {
        const donors = getDonors();
        donors.splice(index, 1);
        saveDonors(donors);
        renderDonors();
        updateDashboard();  // 🔥 update after delete
    };

    /* ======================
       GPS TRACKING
    ====================== */

    if (getLocationBtn) {
        getLocationBtn.addEventListener("click", () => {

            if (!navigator.geolocation) {
                alert("Geolocation not supported.");
                return;
            }

            navigator.geolocation.getCurrentPosition(position => {

                document.getElementById("lat").value =
                    position.coords.latitude.toFixed(6);

                document.getElementById("lng").value =
                    position.coords.longitude.toFixed(6);

            });
        });
    }

    /* ======================
       INITIAL LOAD
    ====================== */

    renderDonors();
    updateDashboard();  // 🔥 run on page load

});
