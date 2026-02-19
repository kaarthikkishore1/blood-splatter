document.addEventListener("DOMContentLoaded", () => {

    function getDonors() {
        return JSON.parse(localStorage.getItem("blood_donors")) || [];
    }

    const donors = getDonors();

    /* ================= BLOOD GROUP DATA ================= */

    const groups = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];
    const groupCounts = groups.map(group =>
        donors.filter(d => d.bloodGroup === group).length
    );

    new Chart(document.getElementById("bloodChart"), {
        type: "pie",
        data: {
            labels: groups,
            datasets: [{
                data: groupCounts,
                backgroundColor: [
                    "#ff1a1a","#cc0000","#ff4d4d","#990000",
                    "#ff6666","#800000","#ff3333","#b30000"
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: "white"
                    }
                }
            }
        }
    });

    /* ================= AVAILABILITY DATA ================= */

    const available = donors.filter(d => d.available).length;
    const unavailable = donors.length - available;

    new Chart(document.getElementById("availabilityChart"), {
        type: "bar",
        data: {
            labels: ["Available", "Unavailable"],
            datasets: [{
                label: "Donors",
                data: [available, unavailable],
                backgroundColor: ["#ff2e2e", "#444"]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: "white" } }
            },
            scales: {
                x: { ticks: { color: "white" } },
                y: { ticks: { color: "white" } }
            }
        }
    });

    /* ================= ELIGIBILITY DATA ================= */

    const eligible = donors.filter(d => {
        const age = parseInt(d.age);
        const systolic = parseInt(d.bp.split("/")[0]);
        return age >= 18 && age <= 60 && systolic >= 90 && systolic <= 140;
    }).length;

    const notEligible = donors.length - eligible;

    new Chart(document.getElementById("eligibilityChart"), {
        type: "doughnut",
        data: {
            labels: ["Eligible", "Not Eligible"],
            datasets: [{
                data: [eligible, notEligible],
                backgroundColor: ["#ff2e2e", "#333"]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: "white" }
                }
            }
        }
    });

});
